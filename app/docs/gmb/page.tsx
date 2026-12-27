import type { Metadata } from "next";
import DocsView from "../DocsView";

export const metadata: Metadata = {
  title: "AllChat GMB Docs: Google Business Profile Guides",
  description: "Step-by-step guides for AllChat GMB. Connect Google, answer reviews, plan posts, take bookings, build workflows and follow your ranking.",
};

export default function Page() {
  return <DocsView product="gmb" />;
}
