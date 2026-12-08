import type { Metadata } from "next";

// The docs page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "AllChat Docs – Guides & API Reference",
  description:
    "AllChat documentation: step-by-step guides and API reference for connecting WhatsApp, sending messages and templates, running campaigns and building automations.",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
