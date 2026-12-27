"use client";

import { Bell, CalendarCheck, Check, Clock, GitBranch, IndianRupee, MapPin, MessageSquareText, QrCode, Reply, Star } from "lucide-react";
import { Stars } from "./BusinessCheck";
import { WindowFrame } from "./ui";

/* All businesses, people and numbers in these pictures are examples. */

const MENU = ["Home", "Edit details", "Reviews", "Posts", "Photos", "Inbox", "Bookings", "Workflows", "Ranking", "Monthly report"];

export function GmbDashboardMock() {
  const views = [38, 44, 41, 52, 49, 60, 58, 66, 71, 69, 80, 86];
  return (
    <WindowFrame url="gmb.allchat.in">
      <div className="grid text-left sm:grid-cols-[170px_1fr]">
        <aside className="hidden border-r border-[#e8e5f0] bg-[#f5f3fa] p-4 sm:block">
          <div className="mb-5 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#67599c] text-white"><MapPin className="h-3.5 w-3.5" /></span>
            <span className="text-[13px] font-bold text-[#332e49]">AllChat GMB</span>
          </div>
          {MENU.map((t, i) => (
            <div key={t} className={`mb-1 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium ${i === 0 ? "bg-[#ded7f0] text-[#51457e]" : "text-[#615c75]"}`}>{t}</div>
          ))}
        </aside>
        <div className="bg-[#fbfafd] p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[16px] font-bold text-[#332e49]">Green Leaf Cafe</div>
              <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-[#615c75]"><Stars n={4.6} className="h-3 w-3" /> 4.6 from 318 reviews</div>
            </div>
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#e8e5f0] bg-white text-[#67599c]">
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#c0564f]" />
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[["Saw your business", "6,240"], ["Calls", "184"], ["Directions", "412"]].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-[#e8e5f0] bg-white p-3">
                <div className="text-[10.5px] text-[#615c75]">{k}</div>
                <div className="mt-1 text-[17px] font-bold text-[#332e49]">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-[1.2fr_1fr]">
            <div className="rounded-xl border border-[#e8e5f0] bg-white p-3">
              <div className="text-[11px] font-semibold text-[#332e49]">Views on Google</div>
              <div className="mt-3 flex h-24 items-end gap-1.5">
                {views.map((h, i) => (
                  <span key={i} className="flex-1 rounded-t bg-[#a598d1]" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-[#e8e5f0] bg-white p-3">
              <div className="text-[11px] font-semibold text-[#332e49]">Waiting for an answer</div>
              {[["Neha", 5, "Loved the filter coffee"], ["Imran", 3, "Good food, slow service"], ["Asha", 5, "Best place to work from"]].map(([n, s, t]) => (
                <div key={n} className="border-b border-[#ece9f4] py-1.5 last:border-0">
                  <div className="flex items-center justify-between text-[10.5px] font-semibold text-[#332e49]">{n} <Stars n={Number(s)} className="h-2.5 w-2.5" /></div>
                  <div className="truncate text-[10.5px] text-[#615c75]">{t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

export function ReviewMock() {
  return (
    <div className="g-card w-[380px] p-6 text-left">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ded7f0] font-bold text-[#51457e]">N</span>
        <div>
          <div className="text-[14.5px] font-semibold text-[#332e49]">Neha</div>
          <Stars n={5} className="h-3.5 w-3.5" />
        </div>
        <span className="ml-auto text-[12px] text-[#615c75]">2 hours ago</span>
      </div>
      <p className="mt-4 text-[14.5px] leading-relaxed text-[#4a4560]">Loved the filter coffee, and the staff found us a quiet table for work.</p>
      <div className="mt-4 rounded-xl bg-[#f5f3fa] p-4">
        <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#51457e]"><Reply className="h-3.5 w-3.5" /> Your answer</div>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4a4560]">Thank you, Neha! We are happy you liked the coffee. Your quiet table is waiting for the next visit.</p>
      </div>
      <div className="mt-4 flex gap-2 text-[12.5px] font-semibold">
        <span className="rounded-lg bg-[#67599c] px-3.5 py-2 text-white">Send to Google</span>
        <span className="rounded-lg border border-[#d8d2ea] px-3.5 py-2 text-[#51457e]">Ready answers</span>
      </div>
    </div>
  );
}

export function RankMock() {
  const grid = [9, 7, 5, 8, 12, 6, 3, 2, 4, 9, 4, 2, 1, 2, 6, 7, 3, 2, 3, 8, 11, 8, 5, 7, 14];
  const look = (n: number) => (n <= 3 ? "bg-[#3d8b64] text-white" : n <= 8 ? "bg-[#e8b65a] text-[#332e49]" : "bg-[#c0564f] text-white");
  return (
    <div className="g-card w-[380px] p-6 text-left">
      <div className="flex items-center justify-between">
        <div className="text-[15px] font-bold text-[#332e49]">“cafe near me”</div>
        <span className="text-[12.5px] text-[#615c75]">Place on Maps</span>
      </div>
      <div className="relative mt-4 overflow-hidden rounded-xl bg-[#ebe8f3] p-5">
        <svg aria-hidden viewBox="0 0 300 300" className="absolute inset-0 h-full w-full" fill="none" stroke="#fff" strokeWidth="9">
          <path d="M-10 90 120 70 190 130 310 110M60-10 80 120 50 310M220-10 190 130 240 310M-10 220 80 200 210 230 310 200" />
        </svg>
        <div className="relative grid grid-cols-5 gap-4">
          {grid.map((n, i) => (
            <span key={i} className={`flex aspect-square items-center justify-center rounded-full text-[13px] font-bold shadow-sm ${look(n)}`}>{n}</span>
          ))}
        </div>
      </div>
      <div className="mt-4 flex justify-between text-[12px] text-[#615c75]">
        {[["#3d8b64", "Top 3"], ["#e8b65a", "4 to 8"], ["#c0564f", "9 and lower"]].map(([c, t]) => (
          <span key={t} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} /> {t}</span>
        ))}
      </div>
    </div>
  );
}

export function FlowMock() {
  const box = "g-card flex items-center gap-3 px-4 py-3 text-[13.5px] font-semibold text-[#332e49]";
  const line = <span className="mx-auto block h-6 w-0.5 bg-[#c5bae3]" />;
  return (
    <div className="w-[400px] text-left">
      <div className={`${box} mx-auto w-[260px]`}><Star className="h-5 w-5 fill-[#e8b65a] text-[#e8b65a]" /> A new review comes in</div>
      {line}
      <div className={`${box} mx-auto w-[260px]`}><GitBranch className="h-5 w-5 text-[#67599c]" /> 4 or 5 stars?</div>
      {line}
      <div className="grid grid-cols-2 gap-4">
        {([["Yes", Reply, "Send a thank you", "Answered on Google"], ["No", Bell, "Alert me", "You answer yourself"]] as const).map(([k, Icon, t, d]) => (
          <div key={k} className="g-card p-4">
            <span className="rounded-full bg-[#eeeaf8] px-2.5 py-1 text-[12px] font-semibold text-[#51457e]">{k}</span>
            <Icon className="mt-4 h-5 w-5 text-[#67599c]" />
            <div className="mt-2 text-[14px] font-semibold text-[#332e49]">{t}</div>
            <div className="text-[12.5px] text-[#615c75]">{d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CustomersMock() {
  const rows = [
    { icon: CalendarCheck, t: "Ravi booked a table for 4", d: "Saturday, 7:30 pm", s: "Booking" },
    { icon: IndianRupee, t: "Meera paid ₹1,200", d: "Payment link for the cake", s: "Paid" },
    { icon: MessageSquareText, t: "Can I bring my dog?", d: "From your feedback form", s: "Inbox" },
    { icon: Clock, t: "Reminder for Ravi", d: "Goes out on WhatsApp one day before", s: "Planned" },
  ];
  return (
    <div className="g-card w-[400px] p-6 text-left">
      <div className="flex items-center justify-between">
        <span className="text-[16px] font-bold text-[#332e49]">Today</span>
        <span className="flex items-center gap-1.5 text-[12.5px] text-[#615c75]"><QrCode className="h-4 w-4" /> Review poster</span>
      </div>
      <div className="mt-3">
        {rows.map((r) => (
          <div key={r.t} className="flex items-center gap-3 border-b border-[#ece9f4] py-3 last:border-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eeeaf8] text-[#67599c]"><r.icon className="h-4.5 w-4.5" /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold text-[#332e49]">{r.t}</span>
              <span className="block text-[12.5px] text-[#615c75]">{r.d}</span>
            </span>
            <span className="rounded-full bg-[#f1eff7] px-2.5 py-1 text-[11.5px] font-medium text-[#51457e]">{r.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProfileMock() {
  return (
    <div className="g-card w-[380px] overflow-hidden text-left">
      <div className="flex h-28 items-end bg-[#cfe0d3] p-4">
        <span className="rounded-lg bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#332e49]">12 photos</span>
      </div>
      <div className="p-6">
        <div className="text-[17px] font-bold text-[#332e49]">Green Leaf Cafe</div>
        {["Name, address and phone", "Opening hours and holidays", "Services with prices", "Food menu", "Social links and WhatsApp"].map((t) => (
          <div key={t} className="mt-3 flex items-center gap-2.5 text-[14px] text-[#4a4560]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e3f3ea] text-[#2f7a55]"><Check className="h-3 w-3" strokeWidth={3} /></span>
            {t}
          </div>
        ))}
        <div className="mt-5 rounded-xl bg-[#f5f3fa] p-3.5">
          <div className="text-[12px] text-[#615c75]">Next post, Friday 10:00</div>
          <div className="text-[13.5px] font-semibold text-[#332e49]">Weekend offer: free cookie with every coffee</div>
        </div>
      </div>
    </div>
  );
}
