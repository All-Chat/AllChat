import { Check } from "lucide-react";
import type { Offer } from "@/lib/gmbOffer";
import { GMB_SIGNUP_URL } from "./ui";

const many = (n: number | undefined, one: string, more: string) => (n === undefined ? "" : n < 0 ? `Unlimited ${more}` : `${n.toLocaleString("en-IN")} ${n === 1 ? one : more}`);

/** The plan cards of AllChat GMB, on /gmb and /pricing/gmb. */
export function GmbPlans({ offer }: { offer: Offer }) {
  return (
    <>
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
        {offer.plans.map((p) => (
          <div key={p.id} className={`g-card flex flex-col p-7 text-[#332e49] ${p.best ? "!border-2 !border-[#8576b9]" : ""}`}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold">{p.name}</h3>
              {p.best && <span className="rounded-full bg-[#eeeaf8] px-3 py-1 text-[13px] font-semibold text-[#51457e]">Best choice</span>}
            </div>
            <p className="mt-5">
              <span className="s-display text-4xl">₹{p.price.toLocaleString("en-IN")}</span> <span className="text-[15px] text-[#615c75]">for {p.days} days</span>
            </p>
            <ul className="mb-8 mt-6 flex-1 space-y-3 text-[15px] text-[#4a4560]">
              {[
                many(p.limits.businesses, "business", "businesses"),
                many(p.limits.workflows, "workflow", "workflows"),
                many(p.limits.team, "team member", "team members"),
                many(p.limits.serp, "Google Maps search a month", "Google Maps searches a month"),
              ].filter(Boolean).map((x) => (
                <li key={x} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#67599c]" strokeWidth={3} /> {x}
                </li>
              ))}
            </ul>
            <a href={GMB_SIGNUP_URL} className={`s-btn ${p.best ? "g-btn" : "g-btn-ghost"}`}>Choose {p.name}</a>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-[14px] text-[#615c75]">
        {offer.gst > 0 && `Plus ${offer.gst}% GST. `}Google Maps searches are used for ranking, competitors and citation checks.
      </p>
    </>
  );
}
