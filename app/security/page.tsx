"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ShieldCheck, Lock, KeyRound, Server, Eye, Users, Activity,
  DatabaseBackup, Bug, Mail, FileText, ArrowRight, AlertTriangle,
  CheckCircle2, MessageSquareLock, Fingerprint,
} from "lucide-react";

type FadeInProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const AnimatedText: React.FC<FadeInProps> = ({ children, delay = 0, className = "" }) => (
  <span className="block overflow-hidden pb-2">
    <motion.span
      initial={{ y: "100%", opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  </span>
);

const PolicyList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2.5 mt-4">
    {items.map((item) => (
      <li key={item} className="flex items-start text-gray-600 group">
        <span className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center mr-3 flex-shrink-0 mt-0.5 group-hover:bg-[#25D366] transition-colors duration-300">
          <span className="w-1.5 h-1.5 bg-[#25D366] rounded-full group-hover:bg-white transition-colors duration-300"></span>
        </span>
        <span className="text-sm md:text-base leading-relaxed group-hover:text-gray-800 transition-colors duration-300">{item}</span>
      </li>
    ))}
  </ul>
);

export default function SecurityPage() {
  const safeguards = [
    {
      icon: Lock,
      title: "Encryption in Transit",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      list: [
        "All traffic to AllChat is served over HTTPS (TLS).",
        "Connections to WhatsApp and other integrations use encrypted channels.",
        "Insecure HTTP requests are redirected to HTTPS.",
      ],
    },
    {
      icon: KeyRound,
      title: "Secure Credential Handling",
      color: "text-blue-500",
      bg: "bg-blue-50",
      list: [
        "Passwords are stored using one-way hashing, never in plain text.",
        "API keys and access tokens are kept server-side.",
        "Secrets are never exposed in the browser or in messages.",
      ],
    },
    {
      icon: Users,
      title: "Role-Based Access",
      color: "text-purple-500",
      bg: "bg-purple-50",
      list: [
        "Team members only see what their role allows.",
        "Account owners can add, restrict, or remove users at any time.",
        "Each workspace's data is kept separate from other customers.",
      ],
    },
    {
      icon: MessageSquareLock,
      title: "Official WhatsApp Business API",
      color: "text-[#075E54]",
      bg: "bg-green-50",
      list: [
        "AllChat connects through Meta's official WhatsApp Business Platform.",
        "Messages follow Meta's template approval and opt-in rules.",
        "No unofficial or scraped WhatsApp connections are used.",
      ],
    },
    {
      icon: Activity,
      title: "Monitoring & Logging",
      color: "text-orange-500",
      bg: "bg-orange-50",
      list: [
        "Platform activity is monitored for unusual or abusive behaviour.",
        "Rate limits help protect against spam and automated attacks.",
        "Suspicious activity is investigated and acted on.",
      ],
    },
    {
      icon: DatabaseBackup,
      title: "Reliable Infrastructure",
      color: "text-pink-500",
      bg: "bg-pink-50",
      list: [
        "Hosted on reputable cloud infrastructure providers.",
        "Regular backups help protect against data loss.",
        "Access to production systems is limited to authorised staff.",
      ],
    },
  ];

  const relatedPolicies = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Data Deletion", href: "/data-deletion" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Acceptable Use", href: "/acceptable-use" },
    { label: "Terms of Service", href: "/terms" },
  ];

  return (
    <div className="min-h-screen bg-[#FAFEFB] text-gray-800 overflow-x-hidden font-sans selection:bg-[#25D366]/20">

      {/* Hero Section */}
      <section className="relative pt-40 md:pt-48 pb-20 md:pb-24 overflow-hidden bg-gradient-to-b from-[#f0fdf4] to-[#FAFEFB]">
        <div className="absolute top-20 left-1/4 h-72 w-72 md:h-96 md:w-96 bg-[#25D366]/10 rounded-full filter blur-[80px] md:blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-1/4 h-80 w-80 md:h-[500px] md:w-[500px] bg-[#075E54]/5 rounded-full filter blur-[90px] md:blur-[120px] pointer-events-none"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 z-10 text-center">
          <FadeIn>
            <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl md:rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-green-100/50 mb-6 md:mb-8">
              <ShieldCheck className="w-8 h-8 md:w-10 md:h-10 text-[#25D366]" />
            </div>
          </FadeIn>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#0B1F1A] tracking-tight mb-6 md:mb-8 leading-[1.1]">
            <AnimatedText>Security at AllChat</AnimatedText>
          </h1>

          <FadeIn delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-600 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                <span className="w-2 h-2 bg-[#25D366] rounded-full"></span> Effective Date: 7 December 2026
              </span>
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-600 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                <AlertTriangle className="w-3.5 h-3.5 text-yellow-500" /> Last Updated: 7 December 2026
              </span>
            </div>
            <p className="text-base md:text-lg text-gray-500 leading-relaxed font-light px-4 max-w-3xl mx-auto">
              Businesses trust AllChat with their customer conversations, so protecting that data is central to how we build and run the platform. This page explains the safeguards we use to keep your account, your messages, and your customers&apos; information secure. AllChat is developed and operated by The Real Leads.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Content Sections Container */}
      <section className="pb-16 md:pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-10 md:space-y-12">

          {/* Commitment & Principles */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <FadeIn>
              <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] h-full relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#25D366] to-[#075E54]"></div>
                <div className="pl-4 md:pl-6">
                  <h2 className="text-xl md:text-2xl font-bold text-[#0B1F1A] mb-4 tracking-tight">Our Security Commitment</h2>
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-4">
                    Security is built into every layer of AllChat, from how we store credentials to how we connect with WhatsApp. We continuously review and improve our practices as the platform grows and as new threats emerge.
                  </p>
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                    We only collect and keep the data needed to provide the Services, as described in our Privacy Policy.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] h-full hover:shadow-[0_20px_60px_-15px_rgba(37,211,102,0.1)] transition-shadow duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 className="w-6 h-6 text-[#25D366]" />
                  <h2 className="text-xl md:text-2xl font-bold text-[#0B1F1A] tracking-tight">Core Principles</h2>
                </div>
                <p className="text-gray-500 text-sm">Our approach to security is guided by:</p>
                <PolicyList items={[
                  "Least-privilege access to data and systems.",
                  "Encryption of data in transit.",
                  "Separation of customer workspaces.",
                  "Continuous monitoring for misuse.",
                  "Prompt response to reported issues.",
                ]} />
              </div>
            </FadeIn>
          </div>

          {/* Safeguards (Bento Grid) */}
          <div>
            <FadeIn className="mb-8 text-center">
              <span className="text-xs font-bold text-[#25D366] uppercase tracking-widest mb-3 block">How We Protect You</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F1A] tracking-tight">
                <AnimatedText>Security Safeguards</AnimatedText>
              </h2>
              <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm md:text-base">The technical and organisational measures we use to keep AllChat and your data safe include:</p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {safeguards.map((s, i) => (
                <FadeIn key={s.title} delay={i * 0.05}>
                  <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] h-full hover:-translate-y-2 hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 group">
                    <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl ${s.bg} flex items-center justify-center mb-5 shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                      <s.icon className={`w-6 h-6 ${s.color}`} />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-[#0B1F1A] mb-3">{s.title}</h3>
                    <ul className="space-y-2.5 mt-2">
                      {s.list.map((item) => (
                        <li key={item} className="flex items-start text-gray-600">
                          <span className={`w-1.5 h-1.5 ${s.color} bg-current rounded-full mt-2 mr-3 flex-shrink-0 opacity-70`}></span>
                          <span className="text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Data Privacy & Your Responsibilities */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <FadeIn>
              <div className="bg-gradient-to-br from-[#f8fafc] to-[#f0fdf4] p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] transition-shadow duration-500 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-6 h-6 text-[#075E54]" />
                  <h2 className="text-xl md:text-2xl font-bold text-[#0B1F1A] tracking-tight">Data Privacy</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-2">Your data belongs to you. We do not sell your business or customer data to third parties.</p>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  You can request deletion of your data at any time. See our{" "}
                  <Link href="/data-deletion" className="text-[#075E54] font-medium underline underline-offset-2 hover:text-[#25D366]">Data Deletion</Link>{" "}
                  page for details.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Fingerprint className="w-6 h-6 text-[#075E54]" />
                  <h2 className="text-xl md:text-2xl font-bold text-[#0B1F1A] tracking-tight">Your Responsibilities</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-2">Security is shared. To keep your account safe, we recommend that you:</p>
                <PolicyList items={[
                  "Use a strong, unique password.",
                  "Never share login credentials or API keys.",
                  "Remove access for former team members promptly.",
                  "Review account activity regularly.",
                  "Contact us immediately if you suspect misuse.",
                ]} />
              </div>
            </FadeIn>
          </div>

          {/* Incident Response (Dark Card) */}
          <FadeIn>
            <div className="bg-gradient-to-br from-[#0B1F1A] via-[#075E54] to-[#0b3d35] p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] text-white shadow-xl relative overflow-hidden h-full">
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#25D366]/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-[#128C7E]/20 rounded-full blur-3xl"></div>

              <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                    <Server className="w-7 h-7 text-[#25D366]" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight">Incident Response</h2>
                  <p className="text-white/70 leading-relaxed text-sm md:text-base">If a security incident occurs, we act quickly to contain it and protect affected users.</p>
                </div>

                <div className="md:col-span-2 bg-white/5 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-white/10">
                  <p className="text-white/80 text-sm mb-4 font-medium">Our response process includes:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {[
                      "Investigating and containing the issue.",
                      "Revoking compromised access or credentials.",
                      "Fixing the root cause.",
                      "Notifying affected customers where required.",
                      "Reviewing what happened to prevent repeats.",
                    ].map((item) => (
                      <li key={item} className="flex items-start text-sm text-white/80">
                        <CheckCircle2 className="w-4 h-4 text-[#25D366] mr-3 flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Responsible Disclosure & Changes */}
          <div className="grid md:grid-cols-5 gap-6 pt-4">
            <FadeIn className="md:col-span-3">
              <div className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] h-full flex flex-col justify-center relative overflow-hidden group hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.08)] transition-shadow duration-500">
                <div className="absolute -top-10 -right-10 h-40 w-40 bg-green-50 rounded-full filter blur-3xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <Bug className="w-6 h-6 text-[#075E54]" />
                    <h3 className="text-2xl font-bold text-[#0B1F1A] tracking-tight">Report a Vulnerability</h3>
                  </div>
                  <p className="text-gray-500 leading-relaxed mb-6 text-sm md:text-base">
                    If you believe you have found a security vulnerability in AllChat, please email us with a description and steps to reproduce it. We review every report and will work with you to resolve valid issues. Please give us reasonable time to fix the issue before disclosing it publicly, and do not access or change other users&apos; data while testing.
                  </p>
                  <motion.a href="mailto:hello@allchat.in?subject=Security%20Report" whileHover={{ x: 5 }} className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center group-hover:bg-[#25D366] transition-colors duration-300">
                      <Mail className="w-5 h-5 text-[#25D366] group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Email Us</p>
                      <span className="font-medium text-gray-700 group-hover:text-[#075E54] transition-colors">hello@allchat.in</span>
                    </div>
                  </motion.a>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="md:col-span-2">
              <div className="bg-white p-8 rounded-[2rem] md:rounded-[2.5rem] border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] h-full flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="w-6 h-6 text-[#075E54]" />
                  <h3 className="text-lg font-bold text-[#0B1F1A]">Changes to This Page</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">We may update this Security page from time to time to reflect improvements to our safeguards, changes in our Services, or legal requirements. The latest version will always be available on our website.</p>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">Related Policies</p>
                  <div className="flex flex-wrap gap-2">
                    {relatedPolicies.map((p) => (
                      <Link key={p.label} href={p.href} className="bg-[#FAFEFB] px-3 py-1.5 rounded-full text-xs font-medium text-gray-700 border border-gray-100 hover:bg-[#25D366] hover:text-white hover:border-transparent transition-all duration-300 flex items-center group">
                        {p.label} <ArrowRight className="w-3 h-3 ml-1.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </section>

    </div>
  );
}
