// app/about/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acceptable Use Policy | AllChat",
  description:
    "Rules for using AllChat responsibly, including opt-in messaging, banned content and spam prevention, in line with WhatsApp Business and Meta policies.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}