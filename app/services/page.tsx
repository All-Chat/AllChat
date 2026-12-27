import type { Metadata } from "next";
import { Products, Together } from "@/components/site/Products";
import { CTABand, PageHero } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Our Services: AllChat for WhatsApp & AllChat GMB for Google",
  description:
    "See both AllChat services: AllChat for WhatsApp chats, campaigns and chatbots, and AllChat GMB for Google reviews, posts, ranking and bookings.",
};

export default function ServicesPage() {
  return (
    <div className="overflow-x-clip bg-[#fbfbf8] text-[#06231a]">
      <PageHero
        eyebrow="Our services"
        lines={["One team.", <span key="g" className="text-[#128c7e]">Two services for your business.</span>]}
        sub="AllChat takes care of your WhatsApp. AllChat GMB takes care of your Google page."
      />
      <Products />
      <Together />
      <CTABand title={["Not sure which one?", <span key="w" className="s-grad-light">Ask us.</span>]} sub="Tell us about your business, and we show you what fits." />
    </div>
  );
}
