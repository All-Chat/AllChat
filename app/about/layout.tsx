// app/about/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About AllChat: WhatsApp Business Communication Platform",
  description:
    "AllChat, by The Real Leads, gives businesses secure, reliable tools to manage conversations, automate workflows and grow on the WhatsApp Business Platform.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}