// app/about/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Deletion Request | AllChat",
  description:
    "How to ask AllChat to delete your account and personal data, what gets removed and how long the deletion takes.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}