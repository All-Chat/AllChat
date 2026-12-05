import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export const runtime = 'nodejs';

const resend = new Resend(process.env.RESEND_API_KEY);

function clean(value: unknown, maxLength = 300): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\t]/g, ' ').trim().slice(0, maxLength);
}

/** Contact page form → email to the same inbox as the Book Free Demo form (RESEND_TO_EMAIL). */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
    }

    // Honeypot: real visitors never see or fill this field.
    if (clean(body.website)) {
      return NextResponse.json({ success: true });
    }

    const fullName = clean(body.fullName, 120);
    const companyName = clean(body.companyName, 160);
    const email = clean(body.email, 200);
    const phone = clean(body.phone, 30);
    const subject = clean(body.subject, 200);
    const message = clean(body.message, 5000);
    const pageUrl = clean(body.page_url, 2000);

    if (!fullName || !email || !phone || !subject || !message) {
      return NextResponse.json({ success: false, error: 'Please fill all required fields.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (phone.replace(/\D/g, '').length < 7) {
      return NextResponse.json({ success: false, error: 'Please enter a valid phone number.' }, { status: 400 });
    }

    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const toEmail = process.env.RESEND_TO_EMAIL;
    if (!process.env.RESEND_API_KEY || !fromEmail || !toEmail) {
      console.error('Missing Resend environment variables.');
      return NextResponse.json({ success: false, error: 'Email service is not configured. Please try again later.' }, { status: 500 });
    }

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Contact Form] ${subject} - ${fullName}`,
      text: [
        'New message received from the AllChat website.',
        '',
        'Source: Contact Form',
        `Page: ${pageUrl || 'Not available'}`,
        '',
        `Full Name: ${fullName}`,
        `Company: ${companyName || 'Not provided'}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Subject: ${subject}`,
        '',
        'Message:',
        message,
      ].join('\n'),
    });

    if (error) {
      console.error('Resend email error:', error);
      return NextResponse.json({ success: false, error: 'Your message could not be sent. Please try again.' }, { status: 502 });
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error('AllChat contact form API error:', error);
    return NextResponse.json({ success: false, error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
