import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

export const metadata: Metadata = {
  title: 'AllChat for Automotive — Sell More Cars on WhatsApp',
  description:
    'AllChat for automotive dealerships: capture leads, book test drives, share car catalogs and follow up with buyers automatically on WhatsApp to sell more cars.',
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
