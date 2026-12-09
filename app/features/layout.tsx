// app/about/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "WhatsApp Automation Features: Chatbot, Inbox & Campaigns",
  description:
    "Explore AllChat features: a shared team inbox, bulk campaigns, drip sequences, a no-code chatbot builder, an AI agent, a WhatsApp shop and Google Sheets sync.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}