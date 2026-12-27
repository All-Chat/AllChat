import type { Metadata } from "next";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "AllChat: WhatsApp Business API, Chatbot & Marketing Tool",
  description:
    "Run WhatsApp campaigns, chatbots, an AI agent, a team inbox, a shop and appointment booking from one dashboard. Built on the official Meta Cloud API.",
};

export default function AllChatLayout({ children }: { children: React.ReactNode }) {
  return children;
}
