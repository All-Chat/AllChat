"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  CalendarCheck,
  Check,
  Clock,
  CreditCard,
  GitBranch,
  Hourglass,
  Image as ImageIcon,
  Link2,
  MessageSquare,
  PhoneCall,
  Search,
  ShoppingBag,
  Tag,
  Users,
  Zap,
} from "lucide-react";
import { Bubble, PhoneFrame, QuickReplies, WindowFrame } from "./ui";
import { EASE } from "./motion";

/* ---------------- Dashboard overview (hero) ---------------- */
export function DashboardMock() {
  const bars = [42, 58, 50, 72, 64, 88, 76, 94, 81, 100, 90, 97];
  return (
    <WindowFrame>
      <div className="grid grid-cols-[180px_1fr] bg-[#fbfcfb] text-left">
        <aside className="hidden border-r border-black/5 p-4 sm:block">
          <div className="mb-5 flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-gradient-to-br from-[#25d366] to-[#128c7e]" />
            <span className="text-[13px] font-bold text-[#06231a]">AllChat</span>
          </div>
          {["Overview", "Live Chat", "Campaigns", "Drip Campaigns", "Workflows", "AI Agent", "E-commerce", "Lead Pipeline", "Appointments", "Integrations"].map((t, i) => (
            <div key={t} className={`mb-1 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium ${i === 0 ? "bg-[#ecfdf3] text-[#075e54]" : "text-[#4b6358]"}`}>
              {t}
            </div>
          ))}
        </aside>
        <div className="col-span-2 p-5 sm:col-span-1">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-[#4b6358]">Good morning 👋</div>
              <div className="text-[16px] font-bold text-[#06231a]">Overview</div>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-black/5 bg-white px-3 py-1.5 text-[11px] text-[#4b6358]">
              <Search className="h-3 w-3" /> Search… <span className="rounded bg-black/5 px-1">⌘K</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["Messages sent", "48,210", "+12%"],
              ["Delivered", "96.4%", "+2.1%"],
              ["Replies", "8,932", "+18%"],
              ["Orders", "₹2.4L", "+9%"],
            ].map(([k, v, d]) => (
              <div key={k} className="rounded-xl border border-black/5 bg-white p-3">
                <div className="text-[10.5px] text-[#4b6358]">{k}</div>
                <div className="mt-1 text-[17px] font-bold text-[#06231a]">{v}</div>
                <div className="text-[10px] font-semibold text-[#128c7e]">{d}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-3 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-xl border border-black/5 bg-white p-3">
              <div className="mb-2 text-[11px] font-semibold text-[#06231a]">Campaign performance</div>
              <div className="flex h-28 items-end gap-1.5">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.05, ease: EASE }}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-[#128c7e] to-[#25d366]"
                  />
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-black/5 bg-white p-3">
              <div className="mb-2 text-[11px] font-semibold text-[#06231a]">Live chats</div>
              {[
                ["Riya S.", "Is the blue one in stock?", "2m"],
                ["Arjun K.", "Booked for 4 PM ✅", "8m"],
                ["Meera", "Payment done 🙏", "12m"],
              ].map(([n, m, t]) => (
                <div key={n} className="flex items-center gap-2 border-b border-black/5 py-1.5 last:border-0">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ecfdf3] text-[10px] font-bold text-[#075e54]">{n[0]}</div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10.5px] font-semibold text-[#06231a]">{n}</div>
                    <div className="truncate text-[10px] text-[#4b6358]">{m}</div>
                  </div>
                  <div className="text-[9px] text-[#4b6358]">{t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

/* ---------------- Live chat ---------------- */
export function InboxMock() {
  return (
    <PhoneFrame title="Riya Sharma" subtitle="Assigned to Priya · Sales">
      <Bubble time="10:02">Hi! Is the blue kurta available in M? 👗</Bubble>
      <Bubble me time="10:03">Yes Riya, it&apos;s in stock. Sharing the details 👇</Bubble>
      <Bubble me time="10:03">
        <div className="mb-1 h-20 rounded-md bg-gradient-to-br from-sky-200 to-sky-400" />
        <b>Cotton Kurta, Blue</b>
        <br />₹1,299 · Sizes S–XL
      </Bubble>
      <Bubble time="10:05">Perfect, how do I order?</Bubble>
      <div className="self-center rounded-md bg-[#fff3c4] px-2 py-1 text-[10px] text-[#54656f]">🔒 Internal note: VIP customer, offer free shipping</div>
      <div className="s-typing self-start rounded-xl bg-white px-3 py-2 shadow-sm">
        <span />
        <span />
        <span />
      </div>
    </PhoneFrame>
  );
}

/* ---------------- Campaign ---------------- */
export function CampaignMock() {
  const rows: [string, number, string][] = [
    ["Delivered", 96, "#25d366"],
    ["Read", 81, "#34b7f1"],
    ["Replied", 38, "#a78bfa"],
    ["Failed", 3, "#f43f5e"],
  ];
  return (
    <div className="w-[360px] max-w-full">
      <div className="s-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[12px] text-[#4b6358]">Campaign</div>
            <div className="text-[17px] font-bold text-[#06231a]">Diwali Sale 🪔</div>
          </div>
          <span className="rounded-full bg-[#ecfdf3] px-2.5 py-1 text-[11px] font-semibold text-[#075e54]">● Running</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          {[
            ["12,480", "Audience"],
            ["11,981", "Sent"],
            ["4,552", "Replies"],
          ].map(([v, k]) => (
            <div key={k} className="rounded-xl bg-[#f6faf8] py-2.5">
              <div className="text-[15px] font-bold text-[#06231a]">{v}</div>
              <div className="text-[10.5px] text-[#4b6358]">{k}</div>
            </div>
          ))}
        </div>
        <div className="mt-5 space-y-3">
          {rows.map(([k, v, c], i) => (
            <div key={k}>
              <div className="mb-1 flex justify-between text-[12px]">
                <span className="font-medium text-[#06231a]">{k}</span>
                <span className="text-[#4b6358]">{v}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-black/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${v}%` }}
                  viewport={{ once: false }}
                  transition={{ duration: 1.2, delay: 0.15 * i, ease: EASE }}
                  className="h-full rounded-full"
                  style={{ background: c }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {["Tag: VIP", "Excel upload", "Scheduled 7 PM", "Pause / Resume"].map((t) => (
            <span key={t} className="rounded-full border border-black/5 bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#4b6358]">
              {t}
            </span>
          ))}
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
        className="s-card -mt-6 ml-auto mr-[-20px] w-[230px] p-3.5"
      >
        <div className="flex items-center gap-2 text-[12px] font-semibold text-[#06231a]">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0f9d58] text-[10px] font-bold text-white">GS</span>
          Synced to Google Sheets
        </div>
        <div className="mt-1 text-[10.5px] text-[#4b6358]">Message-level report updated just now</div>
      </motion.div>
    </div>
  );
}

/* ---------------- Drip ---------------- */
export function DripMock() {
  const steps = [
    { d: "Day 0", t: "Welcome + brochure", icon: MessageSquare },
    { d: "Day 2 · 10:00", t: "Customer stories", icon: ImageIcon },
    { d: "Day 5 · 18:30", t: "Limited-time offer", icon: Zap },
    { d: "Day 9", t: "Book a call reminder", icon: PhoneCall },
  ];
  return (
    <div className="s-card w-[360px] max-w-full p-6">
      <div className="mb-5 flex items-center justify-between">
        <div className="text-[17px] font-bold text-[#06231a]">New Lead Nurture</div>
        <span className="rounded-full bg-[#ecfdf3] px-2.5 py-1 text-[11px] font-semibold text-[#075e54]">Active</span>
      </div>
      <div className="relative">
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="absolute left-[17px] top-2 h-[calc(100%-16px)] w-[2px] origin-top bg-gradient-to-b from-[#25d366] to-[#128c7e]/20"
        />
        {steps.map((s, i) => (
          <motion.div
            key={s.t}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.25 * i, ease: EASE }}
            className="relative mb-4 flex items-center gap-3 last:mb-0"
          >
            <div className="z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#25d366] text-white shadow">
              <s.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 rounded-xl border border-black/5 bg-[#f8fbf9] px-3 py-2">
              <div className="text-[10.5px] font-semibold text-[#128c7e]">{s.d}</div>
              <div className="text-[13px] font-semibold text-[#06231a]">{s.t}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px]">
        {[
          ["1,204", "Enrolled"],
          ["3,880", "Sent"],
          ["42", "Skipped"],
        ].map(([v, k]) => (
          <div key={k} className="rounded-lg bg-[#f6faf8] py-2">
            <div className="text-[14px] font-bold text-[#06231a]">{v}</div>
            <div className="text-[#4b6358]">{k}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Workflow builder ---------------- */
export function WorkflowMock() {
  const nodes = [
    { x: 20, y: 20, t: "Trigger", s: 'Keyword "price"', icon: Zap, c: "#25d366" },
    { x: 190, y: 20, t: "Message", s: "Menu with buttons", icon: MessageSquare, c: "#10b981" },
    { x: 20, y: 150, t: "Delay", s: "Wait 30 sec", icon: Clock, c: "#0ea5e9" },
    { x: 190, y: 150, t: "Tag Action", s: "Apply: Interested", icon: Tag, c: "#6366f1" },
    { x: 20, y: 280, t: "Inactivity", s: "No reply 1 hr", icon: Hourglass, c: "#d946ef" },
    { x: 190, y: 280, t: "Book Appointment", s: "Pick date & slot", icon: CalendarCheck, c: "#06b6d4" },
  ];
  return (
    <div className="s-card s-grid relative h-[400px] w-[380px] max-w-full overflow-hidden !bg-[#fbfdfc] p-0">
      <svg className="absolute inset-0 h-full w-full" fill="none">
        {[
          "M150 55 C170 55 170 55 190 55",
          "M85 90 C85 120 85 120 85 150",
          "M150 185 C170 185 170 185 190 185",
          "M255 220 C255 250 255 250 255 280",
          "M85 220 C85 250 85 250 85 280",
        ].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="#25d366"
            strokeWidth="2"
            strokeDasharray="5 5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.2 }}
          />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <motion.div
          key={n.t}
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.12 * i, ease: EASE }}
          whileHover={{ y: -3 }}
          className="absolute w-[150px] rounded-xl border border-black/5 bg-white p-2.5 shadow-[0_10px_24px_-14px_rgba(7,94,84,0.5)]"
          style={{ left: n.x + 10, top: n.y + 10 }}
        >
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md text-white" style={{ background: n.c }}>
              <n.icon className="h-3.5 w-3.5" />
            </span>
            <span className="text-[12px] font-bold text-[#06231a]">{n.t}</span>
          </div>
          <div className="mt-1 text-[10.5px] text-[#4b6358]">{n.s}</div>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------------- AI agent ---------------- */
export function AIAgentMock() {
  return (
    <PhoneFrame title="Alex · AI Agent" subtitle="replies instantly">
      <Bubble time="21:14">What are your clinic timings on Sunday?</Bubble>
      <Bubble me time="21:14">
        <span className="mb-0.5 flex items-center gap-1 text-[9.5px] font-semibold text-[#128c7e]">
          <Bot className="h-3 w-3" /> AI Agent
        </span>
        We&apos;re open 10 AM – 2 PM on Sundays. Would you like me to book a slot?
      </Bubble>
      <Bubble time="21:15">Yes, 11 AM please</Bubble>
      <Bubble me time="21:15">
        Done ✅ Your appointment is booked for <b>Sun, 11:00 AM</b>. You&apos;ll get a reminder 2 hours before.
      </Bubble>
      <Bubble time="21:16">Kya aap Hindi mein baat kar sakte hain?</Bubble>
      <Bubble me time="21:16">Haan bilkul! Main aapki kya madad kar sakta hoon? 😊</Bubble>
    </PhoneFrame>
  );
}

/* ---------------- Shop ---------------- */
export function ShopMock() {
  return (
    <PhoneFrame title="Urban Threads" subtitle="WhatsApp Shop">
      <Bubble me time="16:40">
        <div className="mb-1 grid grid-cols-2 gap-1">
          <div className="h-14 rounded bg-gradient-to-br from-amber-200 to-orange-300" />
          <div className="h-14 rounded bg-gradient-to-br from-emerald-200 to-teal-300" />
        </div>
        <b>New Arrivals 🛍️</b>
        <br />
        Tap to browse our catalogue
      </Bubble>
      <QuickReplies items={["View catalogue"]} />
      <Bubble time="16:42">
        <span className="flex items-center gap-1 font-semibold">
          <ShoppingBag className="h-3 w-3" /> Order · 2 items
        </span>
        ₹2,598
      </Bubble>
      <Bubble me time="16:42">Thanks! Please share your delivery address 📦</Bubble>
      <Bubble me time="16:43">
        <span className="flex items-center gap-1 font-semibold">
          <CreditCard className="h-3 w-3" /> Pay ₹2,598
        </span>
        Secure Razorpay link · or choose COD
      </Bubble>
      <div className="self-center rounded-md bg-white/80 px-2 py-1 text-[10px] font-medium text-[#075e54]">✓ Payment received · Order CONFIRMED</div>
    </PhoneFrame>
  );
}

/* ---------------- Appointments ---------------- */
export function AppointmentMock() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const booked = [3, 4, 9, 11, 12, 17, 18, 23, 25];
  return (
    <div className="s-card w-[360px] max-w-full p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-[17px] font-bold text-[#06231a]">December</div>
        <div className="flex gap-1 text-[10.5px]">
          <span className="rounded-full bg-[#ecfdf3] px-2 py-0.5 font-semibold text-[#075e54]">Booked</span>
          <span className="rounded-full bg-rose-50 px-2 py-0.5 font-semibold text-rose-600">Busy</span>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center text-[11px]">
        {days.map((d) => (
          <motion.div
            key={d}
            whileHover={{ scale: 1.12 }}
            className={`rounded-lg py-1.5 font-semibold ${
              booked.includes(d) ? "bg-[#25d366] text-white" : d === 20 ? "bg-rose-100 text-rose-600" : "bg-[#f6faf8] text-[#4b6358]"
            }`}
          >
            {d}
          </motion.div>
        ))}
      </div>
      <div className="mt-5 space-y-2">
        {[
          ["1 day before", "Reminder template"],
          ["2 hours before", "Reminder template"],
          ["1 day after", "Feedback request"],
        ].map(([a, b]) => (
          <div key={a} className="flex items-center justify-between rounded-xl bg-[#f8fbf9] px-3 py-2 text-[12px]">
            <span className="flex items-center gap-2 font-semibold text-[#06231a]">
              <Clock className="h-3.5 w-3.5 text-[#128c7e]" /> {a}
            </span>
            <span className="text-[#4b6358]">{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Lead pipeline ---------------- */
export function PipelineMock() {
  const cols = [
    { t: "✨ New", c: ["Rahul M.", "Sana K."] },
    { t: "🔥 Hot", c: ["Vikram", "Anita R."] },
    { t: "📅 Meeting", c: ["Kabir"] },
    { t: "🏆 Won", c: ["Neha P."] },
  ];
  return (
    <div className="s-card w-[400px] max-w-full p-5">
      <div className="mb-4 text-[17px] font-bold text-[#06231a]">Lead Pipeline</div>
      <div className="grid grid-cols-4 gap-2">
        {cols.map((col, ci) => (
          <div key={col.t} className="rounded-xl bg-[#f6faf8] p-2">
            <div className="mb-2 text-[10.5px] font-bold text-[#06231a]">{col.t}</div>
            {col.c.map((n, i) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: ci * 0.15 + i * 0.1 }}
                whileHover={{ y: -2, rotate: -1 }}
                className="mb-1.5 rounded-lg border border-black/5 bg-white p-1.5 text-[10px] font-medium text-[#06231a] shadow-sm"
              >
                {n}
                <div className="mt-1 h-1 w-8 rounded-full bg-[#25d366]/40" />
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- API ---------------- */
export function ApiMock() {
  return (
    <div className="w-[420px] max-w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a1a15] font-mono text-[12px] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 text-white/40">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2">POST /api/v1/messages</span>
      </div>
      <pre className="overflow-x-auto p-4 leading-relaxed text-white/80">
        <span className="text-[#25d366]">curl</span> -X POST https://app.allchat.in/api/v1/messages \{"\n"}
        {"  "}-H <span className="text-amber-300">&quot;Authorization: Bearer ac_live_…&quot;</span> \{"\n"}
        {"  "}-d <span className="text-amber-300">&apos;{"{"}</span>
        {"\n"}
        {"    "}<span className="text-sky-300">&quot;to&quot;</span>: <span className="text-amber-300">&quot;919876543210&quot;</span>,{"\n"}
        {"    "}<span className="text-sky-300">&quot;template&quot;</span>: {"{"} <span className="text-sky-300">&quot;name&quot;</span>: <span className="text-amber-300">&quot;order_update&quot;</span>,{"\n"}
        {"      "}<span className="text-sky-300">&quot;variables&quot;</span>: [<span className="text-amber-300">&quot;Riya&quot;</span>, <span className="text-amber-300">&quot;#4082&quot;</span>] {"}"}{"\n"}
        {"  "}<span className="text-amber-300">{"}"}&apos;</span>
      </pre>
      <div className="border-t border-white/10 px-4 py-3 text-[11.5px] text-[#25d366]">
        ← 200 {"{"} &quot;success&quot;: true, &quot;messageId&quot;: &quot;wamid.HBg…&quot; {"}"}
      </div>
    </div>
  );
}

/* Small icon tile for grids */
export const FEATURE_ICONS = { BarChart3, Bot, CalendarCheck, Check, GitBranch, Link2, MessageSquare, ShoppingBag, Tag, Users, Zap };
