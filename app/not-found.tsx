import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";

// Own title/description so the 404 page doesn't repeat the home page's.
export const metadata: Metadata = {
  title: "Page Not Found – AllChat",
  description: "Sorry, the page you were looking for doesn't exist or has moved. Head back to the AllChat home page or explore our WhatsApp tools.",
};

export default function NotFound() {
  return <NotFoundContent />;
}
