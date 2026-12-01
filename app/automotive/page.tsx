'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { CalendarCheck } from 'lucide-react';
import Hero from './_components/Hero';
import PhoneAssembly from './_components/PhoneAssembly';
import DemoModal from './_components/DemoModal';
import {
  DealerBento,
  FAQ,
  FinalCTA,
  Highlights,
  HowItWorks,
  Included,
  Pricing,
  Testimonials,
} from './_components/Sections';
import { CampaignScene, WhyHub, WorkflowScene } from './_components/Scenes';
import { WhatsAppIcon } from './_components/primitives';
import { WHATSAPP_NUMBER_URL } from './_components/data';
import './automotive.css';

const NAV_LINKS = [
  { href: '#why', label: 'Why AllChat' },
  { href: '#features', label: 'Features' },
  { href: '#campaigns', label: 'Campaigns' },
  { href: '#auto-dealers', label: 'Dealers' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

const ATTRIBUTION_STORAGE_KEY = 'allchat_utm_attribution_v1';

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

function captureAttribution(): Attribution {
  try {
    const params = new URLSearchParams(window.location.search);
    const keys = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
      'utm_id',
      'gclid',
      'fbclid',
      'msclkid',
    ] as const;

    let saved: Attribution = {};

    try {
      const existing = localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
      if (existing) saved = JSON.parse(existing);
    } catch {
      saved = {};
    }

    const hasNewTracking = keys.some((key) => params.has(key));

    if (hasNewTracking) {
      const updated: Attribution = { ...saved };

      keys.forEach((key) => {
        const value = params.get(key)?.trim();
        if (value) updated[key] = value;
      });

      // Keep the original landing page for first-touch attribution.
      if (!updated.landing_page) {
        updated.landing_page = window.location.href;
      }

      if (!updated.referrer && document.referrer) {
        updated.referrer = document.referrer;
      }

      updated.captured_at = new Date().toISOString();
      saved = updated;

      localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(saved));
    }

    return saved;
  } catch (error) {
    console.warn('AllChat attribution capture failed:', error);
    return {};
  }
}

export default function AutomotivePage() {
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [demoEventId, setDemoEventId] = useState<string>('');
  const demoEventFiredRef = useRef<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>('');

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  const [showMobileBar, setShowMobileBar] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const inScene = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]')).some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= 1 && r.bottom >= window.innerHeight - 1;
    });

    const next = y > 600 && !inScene;
    setShowMobileBar((prev) => (prev === next ? prev : next));
  });

  // Capture ad attribution when the visitor lands on this page.
  useEffect(() => {
    captureAttribution();
  }, []);

  // Fire GTM event only after the Thank You UI has rendered.
  useEffect(() => {
    if (!formSubmitted || demoEventFiredRef.current) return;

    demoEventFiredRef.current = true;

    const dataLayerWindow = window as typeof window & {
      dataLayer?: Array<Record<string, unknown>>;
    };

    dataLayerWindow.dataLayer = dataLayerWindow.dataLayer || [];
    dataLayerWindow.dataLayer.push({
      event: 'demo_form_success',
      form_name: 'Book Free Demo',
      page_path: window.location.pathname,
      event_id: demoEventId,
    });
  }, [formSubmitted, demoEventId]);

  useEffect(() => {
    const globalNavbar = document.querySelector<HTMLElement>('header, nav');
    if (globalNavbar) globalNavbar.style.display = 'none';

    return () => {
      if (globalNavbar) globalNavbar.style.display = '';
    };
  }, []);

  useEffect(() => {
    document.title = 'AllChat for Automotive — Sell More Cars on WhatsApp';

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') setModalOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [modalOpen]);

  const openModal = (): void => {
    demoEventFiredRef.current = false;
    setFormSubmitted(false);
    setDemoEventId('');
    setSubmitError('');
    setModalOpen(true);
  };

  const closeModal = (): void => setModalOpen(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const eventId = crypto.randomUUID();

    // Read saved attribution again at submission time.
    const attribution = captureAttribution();

    const payload = {
      ...Object.fromEntries(formData.entries()),
      event_id: eventId,
      event_source_url: window.location.href,
      attribution,
    };

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/send-demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || 'Your request could not be sent. Please try again.');
      }

      // Keep the same ID for browser Pixel and server-side CAPI.
      setDemoEventId(eventId);
      setFormSubmitted(true);

      window.setTimeout(() => {
        setModalOpen(false);

        window.setTimeout(() => {
          setFormSubmitted(false);
          setDemoEventId('');
          form.reset();
        }, 300);
      }, 4000);
    } catch (error) {
      console.error('AllChat demo form error:', error);

      setSubmitError(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auto-page">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d6f3df] bg-[rgba(240,253,246,0.97)] lg:bg-[rgba(240,253,246,0.82)] lg:backdrop-blur-xl lg:backdrop-saturate-150">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="AllChat for Automotive, back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="AllChat" className="h-8 w-auto" />
            <span className="hidden border-l border-[#d6f3df] pl-3 text-[13px] font-semibold text-[#075e54] sm:inline">
              Automotive
            </span>
          </a>

          <nav aria-label="Page sections" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-[13px] font-medium text-[#4b6358] transition hover:text-[#075e54]">
                {l.label}
              </a>
            ))}
          </nav>

          <button
            onClick={openModal}
            className="rounded-full bg-gradient-to-r from-[#25d366] to-[#128c7e] px-4 py-2 text-[12.5px] font-semibold text-white shadow-md shadow-emerald-600/30 transition hover:-translate-y-0.5"
          >
            Book Free Demo
          </button>
        </div>

        <motion.div style={{ scaleX: progress }} className="h-[2px] origin-left bg-gradient-to-r from-[#25d366] to-[#128c7e]" />
      </header>

      <Hero onBookDemo={openModal} />
      <PhoneAssembly onBookDemo={openModal} />
      <WhyHub onBookDemo={openModal} />
      <Highlights />
      <CampaignScene onBookDemo={openModal} />
      <WorkflowScene onBookDemo={openModal} />
      <DealerBento onBookDemo={openModal} />
      <HowItWorks />
      <Testimonials />
      <Included onBookDemo={openModal} />
      <Pricing onBookDemo={openModal} />
      <FAQ />
      <FinalCTA onBookDemo={openModal} />

      <AnimatePresence>
        {showMobileBar && !modalOpen && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d6f3df] bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_30px_-12px_rgba(7,94,84,0.35)] md:hidden"
          >
            <div className="flex items-center gap-2">
              <button
                onClick={openModal}
                className="auto-btn-primary flex flex-1 items-center justify-center gap-2 !px-4 !py-3 text-[14.5px]"
              >
                <CalendarCheck className="h-4 w-4" /> Book Free Demo
              </button>

              <a
                href={WHATSAPP_NUMBER_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white shadow-md"
              >
                <WhatsAppIcon className="h-6 w-6" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={WHATSAPP_NUMBER_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="auto-wa fixed bottom-5 right-5 z-40 hidden h-14 w-14 items-center justify-center rounded-full auto-pulse bg-gradient-to-br from-[#25d366] to-[#075e54] shadow-[0_12px_40px_-8px_rgba(37,211,102,0.7)] transition-transform hover:scale-110 md:flex"
      >
        <span className="auto-wa-tooltip">Chat with us on WhatsApp</span>
        <WhatsAppIcon className="h-7 w-7 text-white" />
      </a>

      <DemoModal
        open={modalOpen}
        submitted={formSubmitted}
        submitting={isSubmitting}
        error={submitError}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}