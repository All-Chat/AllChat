'use client';

import { type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, X } from 'lucide-react';
import { EASE, WhatsAppIcon } from './primitives';

interface DemoModalProps {
  open: boolean;
  submitted: boolean;
  submitting: boolean;
  error: string;
  onClose: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export default function DemoModal({ open, submitted, submitting, error, onClose, onSubmit }: DemoModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="demo-modal"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-[#075e54]/55 backdrop-blur-md" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-title"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative max-h-[92vh] w-full max-w-[480px] overflow-y-auto rounded-[28px] bg-white text-[#06231a] shadow-[0_40px_120px_-20px_rgba(7,94,84,0.6)]"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/5 transition hover:bg-black/10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="px-7 pb-2 pt-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#25d366] to-[#075e54]">
                <WhatsAppIcon className="h-6 w-6 text-white" />
              </div>
              <h3 id="demo-title" className="auto-display mt-5 text-[28px]">
                Book your free demo.
              </h3>
              <p className="mt-1 text-[15px] text-[#4b6358]">Our team will reach out within 24 hours.</p>
            </div>

            {!submitted ? (
              <form onSubmit={onSubmit} className="space-y-4 p-7">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="auto-label">
                      First name <span className="text-[#ff3b30]">*</span>
                    </label>
                    <input type="text" name="firstName" required placeholder="John" className="auto-input" />
                  </div>
                  <div>
                    <label className="auto-label">
                      Last name <span className="font-normal text-[#86868b]">(optional)</span>
                    </label>
                    <input type="text" name="lastName" placeholder="Doe" className="auto-input" />
                  </div>
                </div>
                <div>
                  <label className="auto-label">
                    Which service are you interested in? <span className="text-[#ff3b30]">*</span>
                  </label>
                  <select name="service" required className="auto-input" defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Official WhatsApp API</option>
                    <option>AI Chatbot &amp; Automation</option>
                    <option>Bulk WhatsApp Campaigns</option>
                    <option>Shared Team Inbox</option>
                    <option>CRM Integration</option>
                    <option>All of the above</option>
                  </select>
                </div>
                <div>
                  <label className="auto-label">
                    Phone number <span className="text-[#ff3b30]">*</span>
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex w-12 items-center justify-center border-r border-[#d6f3df] text-sm font-medium text-[#4b6358]">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      pattern="[0-9]{10}"
                      maxLength={10}
                      placeholder="98765 43210"
                      className="auto-input"
                      style={{ paddingLeft: '4rem' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="auto-label">
                    Email ID <span className="text-[#ff3b30]">*</span>
                  </label>
                  <input type="email" name="email" required placeholder="john@business.com" className="auto-input" />
                </div>
                {error && (
                  <div role="alert" className="rounded-xl bg-[#ff3b30]/8 px-4 py-3 text-sm text-[#d70015]">
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 auto-btn-primary w-full !py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Sending request…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Submit &amp; Book Demo
                    </>
                  )}
                </button>
                <p className="text-center text-[11.5px] leading-relaxed text-[#86868b]">
                  By submitting, you agree to be contacted by AllChat regarding your request.
                </p>
              </form>
            ) : (
              <div className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.15, 1] }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="#128c7e" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
                    <motion.path
                      d="M5 13l4 4L19 7"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    />
                  </svg>
                </motion.div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em]">Thank you! 🎉</h3>
                <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#4b6358]">
                  Your request has been received. Our team will contact you within 24 hours to schedule your
                  personalized AllChat demo.
                </p>
                <button onClick={onClose} className="mt-6 rounded-full border border-[#d6f3df] bg-white px-6 py-3 text-[15px] font-semibold text-[#075e54] transition hover:bg-emerald-50">
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
