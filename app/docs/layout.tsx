import type { Metadata } from "next";

// The docs page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "AllChat Docs: WhatsApp API Guides & Setup Help",
  description:
    "Step-by-step guides to set up AllChat. Connect WhatsApp, run campaigns, build chatbots, manage templates, and use the REST API and webhooks.",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
