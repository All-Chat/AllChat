"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, Globe, Mail, Send } from "lucide-react";
import { EASE, Reveal, SpotCard } from "@/components/site/motion";
import { DASHBOARD_URL, GMB_URL, PageHero, WhatsAppIcon } from "@/components/site/ui";

type Form = { fullName: string; companyName: string; email: string; phone: string; subject: string; message: string };
const EMPTY: Form = { fullName: "", companyName: "", email: "", phone: "", subject: "", message: "" };
const TOPICS = ["Product Demo", "AllChat GMB", "Sales Enquiries", "Technical Support", "Account Assistance", "Business Partnerships"];

export default function ContactPage() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const formRef = useRef<HTMLFormElement>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website, page_url: window.location.href }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.success) throw new Error(result.error || "Your message could not be sent. Please try again.");
      setSubmitted(true);
      setForm(EMPTY);
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const pickTopic = (t: string) => {
    setForm((f) => ({ ...f, subject: t }));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="overflow-x-clip bg-[#fbfbf8] text-[#06231a]">
      <PageHero
        eyebrow="Contact us"
        lines={["Let's talk.", <span key="g" className="s-grad">We reply fast.</span>]}
        sub="Product questions, a demo, technical help or a partnership idea: our team is here to help."
      />

      <section className="px-5 pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col gap-6">
            <Reveal>
              <SpotCard dark className="s-dark overflow-hidden rounded-[32px] p-8 sm:p-10">
                <h2 className="text-2xl font-bold text-white">Contact information</h2>
                <div className="mt-8 space-y-6">
                  {[
                    { icon: Mail, k: "Email", v: <a href="mailto:hello@allchat.in" className="s-link">hello@allchat.in</a> },
                    { icon: Globe, k: "Website", v: <a href="https://www.allchat.in" className="s-link">www.allchat.in</a> },
                  ].map((r) => (
                    <div key={r.k} className="group flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#25d366] transition group-hover:bg-[#25d366] group-hover:text-[#031510]">
                        <r.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-[13px] text-white/50">{r.k}</div>
                        <div className="text-[16px] font-semibold text-white">{r.v}</div>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#25d366]">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <div className="text-[13px] text-white/50">Business hours (IST)</div>
                      <div className="mt-2 space-y-1.5 text-[14.5px]">
                        {[
                          ["Monday – Friday", "9:30 AM – 6:30 PM"],
                          ["Saturday", "10:00 AM – 2:00 PM"],
                          ["Sunday", "Closed"],
                        ].map(([d, h]) => (
                          <div key={d} className="flex justify-between gap-4 border-b border-white/10 pb-1.5 last:border-0">
                            <span className="text-white/70">{d}</span>
                            <span className="font-semibold text-white">{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SpotCard>
            </Reveal>
            <Reveal delay={0.1}>
              <SpotCard className="s-card p-8">
                <h3 className="text-xl font-bold">How can we help?</h3>
                <p className="mt-2 text-[14.5px] text-[#4b6358]">Pick a topic and we&apos;ll add it to your message.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <motion.button
                      key={t}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => pickTopic(t)}
                      className={`rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-colors ${
                        form.subject === t ? "border-[#06231a] bg-[#06231a] text-white" : "border-black/10 bg-white text-[#0b3b31] hover:border-[#25d366]"
                      }`}
                    >
                      {t}
                    </motion.button>
                  ))}
                </div>
              </SpotCard>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <form ref={formRef} onSubmit={onSubmit} className="relative s-card s-shine-border h-full rounded-[32px] p-8 sm:p-10">
              <h2 className="s-display text-3xl sm:text-4xl">Send us a message</h2>
              <p className="mt-2 text-[15px] text-[#4b6358]">Fill in the form and our team will get back to you as soon as possible.</p>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="fullName" value={form.fullName} onChange={onChange} />
                <Field label="Company" name="companyName" value={form.companyName} onChange={onChange} />
                <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} />
                <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={onChange} />
                <div className="sm:col-span-2">
                  <Field label="Subject" name="subject" value={form.subject} onChange={onChange} />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[13px] font-semibold text-[#075e54]">Message</label>
                  <textarea name="message" required rows={5} value={form.message} onChange={onChange} placeholder="Tell us a little about what you need…" className="s-input resize-none" />
                </div>
              </div>
              <div className="mt-6 min-h-[56px]">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="ok"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ ease: EASE }}
                      className="flex items-center gap-3 rounded-2xl bg-[#ecfdf3] px-5 py-4 font-semibold text-[#075e54]"
                    >
                      <CheckCircle2 className="h-5 w-5" /> Message sent! We&apos;ll be in touch soon.
                    </motion.div>
                  ) : (
                    <motion.button key="btn" type="submit" disabled={sending} exit={{ opacity: 0 }} className="s-btn s-btn-primary group w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
                      {sending ? "Sending…" : "Send message"}
                      {!sending && <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1" />}
                    </motion.button>
                  )}
                </AnimatePresence>
                {error && !submitted && (
                  <p role="alert" className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[14px] font-medium text-rose-700">
                    {error}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-20 sm:pb-28">
        <Reveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[32px] border border-black/5 bg-white p-8 lg:flex-row lg:items-center sm:p-10">
            <div className="flex items-center gap-5">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25d366] text-white">
                <WhatsAppIcon className="h-7 w-7" />
              </span>
              <div>
                <div className="text-xl font-bold">Already a customer?</div>
                <div className="text-[15px] text-[#4b6358]">Choose the dashboard you want to open.</div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={DASHBOARD_URL} className="s-btn s-btn-dark">
                Open AllChat <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={GMB_URL} className="s-btn g-btn">
                Open AllChat GMB <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function Field({ label, name, value, onChange, type = "text" }: { label: string; name: keyof Form; value: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[13px] font-semibold text-[#075e54]">
        {label}
      </label>
      <input id={name} name={name} type={type} required={name !== "companyName"} value={value} onChange={onChange} className="s-input" />
    </div>
  );
}
