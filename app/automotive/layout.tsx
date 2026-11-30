import { Inter } from 'next/font/google';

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
