import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security at AllChat: How We Protect Your Data",
  description:
    "AllChat keeps your WhatsApp conversations and customer data safe, with access controls, encryption and secure infrastructure on Meta's Cloud API.",
};

export default function SecurityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
