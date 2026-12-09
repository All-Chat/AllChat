// app/about/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact AllChat: Book a Demo or Get Support",
  description:
    "Talk to the AllChat team about a product demo, pricing, technical support or partnerships. Email hello@allchat.in or send us a message, and we reply fast.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}