// app/about/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AllChat Pricing: WhatsApp API Plans from ₹999/Month",
  description:
    "Compare AllChat plans: Starter at ₹999/month, Growth at ₹2,999/month or a custom Enterprise plan. All plans include the team inbox, campaigns and automation tools.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}