import type { Metadata } from "next";
import { getOffer } from "@/lib/gmbOffer";
import GmbPage from "./GmbPage";

export const metadata: Metadata = {
  title: "AllChat GMB: Google Business Profile Management Tool",
  description:
    "Answer reviews, plan posts, track your Google Maps ranking, take bookings and payments, and manage every Google business from one place. Check your business for free.",
};

export const revalidate = 3600;

export default async function Page() {
  return <GmbPage offer={await getOffer()} />;
}
