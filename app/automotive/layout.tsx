import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

export const metadata: Metadata = {
  title: "WhatsApp for Car Dealerships | AllChat Automotive",
  description:
    "Capture Meta leads, book test drives, share brochures and send service reminders on WhatsApp. An AI chatbot replies to buyers 24×7. Built for auto dealers.",
};

// Loaded here (a Server Component) rather than in the client page:
// Turbopack fails to resolve next/font files imported from a 'use client' module.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-auto-inter',
  display: 'swap',
});

export default function AutomotiveLayout({ children }: { children: React.ReactNode }) {
  return <div className={inter.variable}>{children}</div>;
}
