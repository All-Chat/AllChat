import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AllChat Security",
  description:
    "How AllChat protects your business and customer data: encryption in transit, access controls, secure WhatsApp Business API integration, monitoring and responsible disclosure.",
};

export default function SecurityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
