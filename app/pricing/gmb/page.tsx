import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GmbPlans } from "@/components/site/GmbPlans";
import { SectionHead } from "@/components/site/motion";
import { JsonLd, SITE } from "@/components/JsonLd";
import { ProductSwitch } from "@/components/site/ProductSwitch";
import { CTABand, FAQList, GMB_SIGNUP_URL, PageHero } from "@/components/site/ui";
import { getOffer } from "@/lib/gmbOffer";

export const metadata: Metadata = {
  title: "AllChat GMB Pricing: Google Business Profile Tool Plans",
  description: "Compare the AllChat GMB plans for one shop or many: reviews, posts, bookings, workflows and ranking for your Google Business Profile.",
};

export const revalidate = 3600;

// The names of the limits in the GMB dashboard. "a month" ones start again every month.
const COMPARE = [
  ["businesses", "Businesses"],
  ["team", "Team members"],
  ["workflows", "Workflows"],
  ["answers", "Review answers a month"],
  ["aiAnswers", "AI answers a month"],
  ["posts", "Posts a month"],
  ["photos", "Photos a month"],
  ["bookings", "Bookings a month"],
  ["payLinks", "Payment links a month"],
  ["reminders", "Reminders a month"],
  ["customers", "Customers in your list"],
  ["keywords", "Search words you follow"],
  ["rivals", "Competitors you watch"],
  ["serp", "Google Maps searches a month"],
];
const show = (n: number | undefined) => (n === undefined ? "–" : n < 0 ? "Unlimited" : n.toLocaleString("en-IN"));

const FAQS = [
  { q: "What happens when my plan or the free days end?", a: "Only the plans page opens until you pay. Your data stays, and everything works again after that. Workflows, booking pages and forms stop in the meantime." },
  { q: "Are there other costs?", a: "Some actions can use credits. The price is shown in the dashboard before you use them. AI answers use your own Gemini or OpenAI key, and Google Ads are paid to Google directly." },
  { q: "What is a Google Maps search?", a: "Ranking, Compare nearby and citation checks look something up on Google Maps. A ranking map with 9 points uses 9 searches. Your own reviews don't use any." },
  { q: "Do I also need an AllChat plan?", a: "No. AllChat GMB works alone. You need AllChat only when you want to send reminders and answers on WhatsApp." },
];

export default async function GmbPricingPage() {
  const offer = await getOffer();
  const plans = offer?.plans ?? [];
  return (
    <div className="overflow-x-clip bg-[#fbfafd] text-[#332e49]">
      {plans.length > 0 && (
        <JsonLd data={{
          "@type": "Service", name: "AllChat GMB", serviceType: "Google Business Profile management tool", url: `${SITE}/pricing/gmb`, areaServed: "IN", provider: { "@id": `${SITE}/#organization`, "@type": "Organization", name: "AllChat" },
          offers: plans.map((p) => ({ "@type": "Offer", name: p.name, url: `${SITE}/pricing/gmb`, priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "INR", referenceQuantity: { "@type": "QuantitativeValue", value: p.days, unitCode: "DAY" } } })),
        }} />
      )}
      <PageHero
        eyebrow="AllChat GMB pricing"
        lines={["One shop or many.", <span key="g" className="text-[#67599c]">Pick your plan.</span>]}
        sub={offer?.freeDays ? `Try it for ${offer.freeDays} days for free, then choose the plan that fits your Google businesses.` : "Choose the plan that fits your Google businesses."}
      >
        <div className="mt-9"><ProductSwitch base="/pricing" current="gmb" /></div>
      </PageHero>

      <section className="px-5 py-16 sm:py-20">
        {offer && plans.length > 0 ? (
          <GmbPlans offer={offer} />
        ) : (
          <div className="g-card mx-auto max-w-xl p-8 text-center">
            <p className="text-[17px] text-[#615c75]">The plans can&apos;t be shown here right now.</p>
            <a href={GMB_SIGNUP_URL} className="s-btn g-btn mt-6">See them in AllChat GMB <ArrowRight className="h-4 w-4" /></a>
          </div>
        )}
      </section>

      {plans.length > 0 && (
        <section className="border-y border-[#e8e5f0] bg-white px-5 py-20 sm:py-28">
          <SectionHead title="What is in each plan" sub="Every plan has all the tools. Only the numbers are different." />
          <div className="g-card mx-auto mt-12 max-w-5xl overflow-x-auto">
            <table className="w-full text-left text-[14px] sm:text-[15px]">
              <thead>
                <tr className="border-b border-[#ece9f4] bg-[#f5f3fa]">
                  <th scope="col" className="p-3 font-semibold text-[#615c75] sm:p-5">Feature</th>
                  {plans.map((p) => <th key={p.id} scope="col" className={`p-3 text-center font-bold sm:p-5 ${p.best ? "text-[#67599c]" : ""}`}>{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([key, name]) => (
                  <tr key={key} className="border-b border-[#ece9f4] last:border-0">
                    <th scope="row" className="p-3 font-medium sm:px-5 sm:py-4">{name}</th>
                    {plans.map((p) => <td key={p.id} className={`p-3 text-center tabular-nums sm:px-5 sm:py-4 ${p.best ? "bg-[#f7f5fc] font-semibold" : "text-[#615c75]"}`}>{show(p.limits[key])}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHead title="Pricing questions" sub={<>See everything it can do on the <Link href="/gmb" className="font-semibold text-[#67599c] underline underline-offset-4">AllChat GMB page</Link>.</>} />
          <div className="mt-12"><FAQList items={FAQS} /></div>
        </div>
      </section>

      <CTABand title={["Not sure which plan?", <span key="w" className="s-grad-light">Ask us.</span>]} sub="Tell us how many businesses you have, and we help you choose." />
    </div>
  );
}
