
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./site.css";
import Navbar from "@/components/Navbar";
import Splash from "@/components/Splash";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import { Trail } from "@/components/Trail";
import { SITE_SECTIONS } from "@/lib/siteLinks";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.allchat.in"),
  // "./" resolves to the current page's own path, so every page gets its own
  // canonical URL unless it sets one itself (blog posts do).
  alternates: { canonical: "./" },
  title: "AllChat: WhatsApp Marketing & Google Business Tools",
  description:
    "AllChat runs your WhatsApp chats, campaigns and chatbots. AllChat GMB manages your Google reviews, posts and ranking. Check your Google business for free.",
  // Link previews. Title and description are taken from each page; the picture is app/opengraph-image.tsx.
  openGraph: { type: "website", siteName: "AllChat", locale: "en_IN", url: "./" },
  twitter: { card: "summary_large_image", site: "@allchatofficial" },
  // Google may show big pictures of our pages
  robots: { "max-image-preview": "large" },
  // Icons come from app/favicon.ico, app/icon.png and app/apple-icon.png.
  // Keep them square: Google ignores non-square icons in search results.
};

const PAGE_NAMES = Object.fromEntries(SITE_SECTIONS.flatMap((s) => s.pages).filter((p) => p.path !== "/").map((p) => [p.path, p.label]));

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${jakarta.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),
              dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-M6ZS2WBC');
          `}
        </Script>
      </head>

      <body className="font-sans antialiased bg-[#FBFBF8] text-[#0B1F1A]">

        {/* Google Tag Manager - No JavaScript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M6ZS2WBC"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <Splash />
        <Trail names={PAGE_NAMES} />
        <Navbar />

        <main>{children}</main>

        <Footer />

        {/* Global Cookie Consent Popup */}
        <CookieConsent />

      </body>
    </html>
  );
}
