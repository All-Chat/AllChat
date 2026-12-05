import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createHash } from 'crypto';

export const runtime = 'nodejs';

const resend = new Resend(process.env.RESEND_API_KEY);
const META_GRAPH_API_VERSION = 'v25.0';

type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  utm_id?: string;
  gclid?: string;
  fbclid?: string;
  msclkid?: string;
  landing_page?: string;
  referrer?: string;
  captured_at?: string;
};

function cleanText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';

  return value
    .replace(/[\r\n\t]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function cleanAttribution(value: unknown): Attribution {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  const raw = value as Record<string, unknown>;

  return {
    utm_source: cleanText(raw.utm_source),
    utm_medium: cleanText(raw.utm_medium),
    utm_campaign: cleanText(raw.utm_campaign),
    utm_term: cleanText(raw.utm_term),
    utm_content: cleanText(raw.utm_content),
    utm_id: cleanText(raw.utm_id),
    gclid: cleanText(raw.gclid),
    fbclid: cleanText(raw.fbclid),
    msclkid: cleanText(raw.msclkid),
    landing_page: cleanText(raw.landing_page, 2000),
    referrer: cleanText(raw.referrer, 2000),
    captured_at: cleanText(raw.captured_at, 100),
  };
}

function sha256(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

function normaliseName(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z]/g, '');
}

function getCookie(cookieHeader: string, name: string): string | undefined {
  const item = cookieHeader
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));

  if (!item) return undefined;

  const value = item.slice(name.length + 1);

  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

async function sendMetaLead(input: {
  eventId: string;
  eventSourceUrl: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  clientIp?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
}): Promise<boolean> {
  const pixelId = process.env.META_PIXEL_ID;
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN;

  if (!pixelId || !accessToken) {
    console.warn('Meta CAPI skipped: META_PIXEL_ID or META_CAPI_ACCESS_TOKEN is missing.');
    return false;
  }

  const userData: Record<string, unknown> = {
    em: [sha256(input.email.trim().toLowerCase())],
    ph: [sha256(`91${input.phone.replace(/\D/g, '').replace(/^91/, '')}`)],
    fn: [sha256(normaliseName(input.firstName))],
  };

  const lastName = normaliseName(input.lastName);

  if (lastName) userData.ln = [sha256(lastName)];
  if (input.clientIp) userData.client_ip_address = input.clientIp;
  if (input.userAgent) userData.client_user_agent = input.userAgent;
  if (input.fbp) userData.fbp = input.fbp;
  if (input.fbc) userData.fbc = input.fbc;

  const event = {
    event_name: 'Lead',
    event_time: Math.floor(Date.now() / 1000),
    event_id: input.eventId,
    action_source: 'website',
    event_source_url: input.eventSourceUrl,
    user_data: userData,
  };

  const endpoint = `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: [event],
      ...(process.env.META_TEST_EVENT_CODE
        ? { test_event_code: process.env.META_TEST_EVENT_CODE }
        : {}),
    }),
    cache: 'no-store',
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error('Meta CAPI request failed:', result);
    return false;
  }

  console.info('Meta CAPI Lead accepted:', {
    events_received: result.events_received,
    fbtrace_id: result.fbtrace_id,
  });

  return true;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const firstName = String(body.firstName ?? '').trim();
    const lastName = String(body.lastName ?? '').trim();
    const service = String(body.service ?? '').trim();
    const phone = String(body.phone ?? '').replace(/\D/g, '');
    const email = String(body.email ?? '').trim();
    const eventId = String(body.event_id ?? '').trim();

    const attribution = cleanAttribution(body.attribution);

    if (!firstName || !service || !phone || !email) {
      return NextResponse.json(
        { success: false, error: 'Please fill all required fields.' },
        { status: 400 }
      );
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit phone number.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!eventId || eventId.length > 100) {
      return NextResponse.json(
        { success: false, error: 'Invalid tracking event. Please refresh and try again.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const toEmail = process.env.RESEND_TO_EMAIL;

    if (!apiKey || !fromEmail || !toEmail) {
      console.error('Missing Resend environment variables.');

      return NextResponse.json(
        { success: false, error: 'Email service is not configured. Please try again later.' },
        { status: 500 }
      );
    }

    const attributionLines = [
      '',
      '--- Marketing Attribution ---',
      `UTM Source: ${attribution.utm_source || 'Not available'}`,
      `UTM Medium: ${attribution.utm_medium || 'Not available'}`,
      `UTM Campaign: ${attribution.utm_campaign || 'Not available'}`,
      `UTM Term: ${attribution.utm_term || 'Not available'}`,
      `UTM Content: ${attribution.utm_content || 'Not available'}`,
      `UTM ID: ${attribution.utm_id || 'Not available'}`,
      `Google Click ID (GCLID): ${attribution.gclid || 'Not available'}`,
      `Facebook Click ID (FBCLID): ${attribution.fbclid || 'Not available'}`,
      `Microsoft Click ID (MSCLKID): ${attribution.msclkid || 'Not available'}`,
      `Original Landing Page: ${attribution.landing_page || 'Not available'}`,
      `Referrer: ${attribution.referrer || 'Not available'}`,
      `Attribution Captured At: ${attribution.captured_at || 'Not available'}`,
    ];

    // 1) Send the demo request email first.
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Book Free Demo] New AllChat Demo Request - ${firstName} ${lastName}`.trim(),
      text: [
        'New demo request received from the AllChat website.',
        '',
        'Source: Book Free Demo',
        '',
        `First Name: ${firstName}`,
        `Last Name: ${lastName || 'Not provided'}`,
        `Service: ${service}`,
        `Phone: +91 ${phone}`,
        `Email: ${email}`,
        `Event ID: ${eventId}`,
        ...attributionLines,
      ].join('\n'),
    });

    if (error) {
      console.error('Resend email error:', error);

      return NextResponse.json(
        { success: false, error: 'Your request could not be sent. Please try again.' },
        { status: 502 }
      );
    }

    // 2) Send the same Lead event to Meta CAPI.
    const forwardedFor = request.headers.get('x-forwarded-for');

    const clientIp = forwardedFor?.split(',')[0]?.trim()
      || request.headers.get('x-real-ip')
      || undefined;

    const cookieHeader = request.headers.get('cookie') ?? '';
    const referer = request.headers.get('referer');
    const bodyUrl = typeof body.event_source_url === 'string' ? body.event_source_url : '';

    let eventSourceUrl = `${new URL(request.url).origin}/automotive`;

    try {
      const candidate = referer || bodyUrl;

      if (candidate) {
        const parsed = new URL(candidate);

        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
          eventSourceUrl = parsed.toString();
        }
      }
    } catch {
      // Keep safe default URL.
    }

    const metaCapiSent = await sendMetaLead({
      eventId,
      eventSourceUrl,
      firstName,
      lastName,
      email,
      phone,
      clientIp,
      userAgent: request.headers.get('user-agent') ?? undefined,
      fbp: getCookie(cookieHeader, '_fbp'),
      fbc: getCookie(cookieHeader, '_fbc'),
    }).catch((error) => {
      console.error('Meta CAPI unexpected error:', error);
      return false;
    });

    return NextResponse.json({
      success: true,
      id: data?.id,
      metaCapiSent,
    });
  } catch (error) {
    console.error('AllChat demo form API error:', error);

    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}