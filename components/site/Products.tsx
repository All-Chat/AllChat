"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, SectionHead } from "./motion";
import { DASHBOARD_URL, GMB_URL } from "./ui";

/* ---------------- The two products ---------------- */
const PRODUCTS = [
  {
    name: "AllChat",
    line: "WhatsApp for your whole team",
    body: "Answer customers, send campaigns, sell and book appointments on the official WhatsApp Business Platform.",
    points: ["Shared team inbox", "Campaigns and drip sequences", "Chatbots and an AI agent", "Shop, payments and orders", "Leads and appointments", "REST API and webhooks"],
    href: "/allchat",
    docs: "/docs",
    open: DASHBOARD_URL,
    card: "bg-[#e9f8ef] border-[#cdebd8]",
    ink: "text-[#075e54]",
    btn: "s-btn-dark",
  },
  {
    name: "AllChat GMB",
    line: "Your Google Business Profile, looked after",
    body: "Answer reviews, plan posts, see your place on Google Maps and turn searches into bookings.",
    points: ["Reviews with ready or AI answers", "Posts, photos and opening hours", "Ranking map and competitors", "Workflows that run by themselves", "Bookings and payment links", "Monthly report for each business"],
    href: "/gmb",
    docs: "/docs/gmb",
    open: GMB_URL,
    card: "bg-[#f1eef9] border-[#ded7f0]",
    ink: "text-[#51457e]",
    btn: "g-btn",
  },
];

export function Products() {
  return (
    <section className="bg-white px-5 py-20 sm:py-28">
      <SectionHead title="Choose what you need" sub="Each product has its own dashboard, login and plans." />
      <div className="mx-auto mt-14 grid max-w-7xl gap-6 lg:grid-cols-2">
        {PRODUCTS.map((p) => (
          <Reveal key={p.name} className={`flex flex-col rounded-[28px] border p-7 sm:p-10 ${p.card}`}>
            <p className={`text-[15px] font-bold ${p.ink}`}>{p.name}</p>
            <h3 className="s-display mt-3 text-[28px] sm:text-4xl">{p.line}</h3>
            <p className="mt-4 text-[17px] leading-relaxed text-[#46564f]">{p.body}</p>
            <ul className="mb-9 mt-7 grid flex-1 content-start gap-3 sm:grid-cols-2">
              {p.points.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-[15px]"><Check className={`mt-1 h-4 w-4 shrink-0 ${p.ink}`} strokeWidth={3} /> {x}</li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href={p.href} className={`s-btn ${p.btn} w-full sm:w-auto`}>See {p.name} <ArrowRight className="h-4 w-4" /></Link>
              <Link href={p.docs} className={`s-link text-[15px] font-semibold ${p.ink}`}>Guides</Link>
              <a href={p.open} className={`s-link text-[15px] font-semibold ${p.ink}`}>Open dashboard</a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- One customer, both products ---------------- */
const WAY = [
  ["Riya searches for a cafe", "She finds yours on Google Maps, with fresh photos and answered reviews.", "AllChat GMB"],
  ["She books a table", "The Book button on Google opens your booking page.", "AllChat GMB"],
  ["She gets a reminder", "It arrives on WhatsApp before the visit, and she can answer there.", "AllChat"],
  ["She hears from you again", "A campaign tells her about the new menu. Your team answers from one inbox.", "AllChat"],
];

export function Together() {
  return (
    <section className="bg-[#fbfbf8] px-5 py-20 sm:py-28">
      <SectionHead title="Better together" sub="Connect AllChat to AllChat GMB with a key, and one customer moves smoothly from Google to WhatsApp." />
      <ol className="mx-auto mt-14 grid max-w-7xl gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {WAY.map(([t, d, who]) => {
          const g = who === "AllChat GMB";
          return (
            <li key={t} className={`border-t-4 pt-6 ${g ? "border-[#a598d1]" : "border-[#25d366]"}`}>
              <span className={`text-[14px] font-semibold ${g ? "text-[#67599c]" : "text-[#0f766b]"}`}>{who}</span>
              <h3 className="mt-2 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-[#4b6358]">{d}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
