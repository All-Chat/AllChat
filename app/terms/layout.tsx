// app/about/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | AllChat",
  description:
    "The terms and conditions that govern your use of AllChat's WhatsApp Business platform, including accounts, billing, acceptable use and liability.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}