// app/about/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | AllChat",
  description:
    "AllChat collects, uses, stores and protects your personal data and your customers' data when you use our WhatsApp Business platform.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}