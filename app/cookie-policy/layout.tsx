// app/about/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | AllChat",
  description:
    "Find out which cookies AllChat uses, why we use them and how you can manage or turn off cookies in your browser.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}