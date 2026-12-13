// app/author/layout.tsx
import { Metadata } from "next";
import { SITE_URL } from "@/lib/siteLinks";

export const metadata: Metadata = {
  title: "AllChat Editorial Team: The Writers Behind the AllChat Blog",
  description:
    "Meet the AllChat Editorial Team: content writers, editors and WhatsApp Business API specialists who research, write and review every guide on the AllChat blog.",
  alternates: { canonical: "/author" },
};

// Structured data so search engines understand who writes the blog.
const schema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/author`,
  name: "AllChat Editorial Team",
  mainEntity: {
    "@type": "Organization",
    name: "AllChat Editorial Team",
    url: `${SITE_URL}/author`,
    description:
      "A team of content writers, editors and product specialists who write and review the guides published on the AllChat blog.",
    email: "hello@allchat.in",
    parentOrganization: {
      "@type": "Organization",
      name: "AllChat",
      url: SITE_URL,
      parentOrganization: { "@type": "Organization", name: "The Real Leads", url: "https://www.therealleads.com/" },
    },
    knowsAbout: [
      "WhatsApp Business API",
      "WhatsApp marketing",
      "WhatsApp chatbots",
      "Broadcast campaigns",
      "Customer support automation",
      "Team inbox",
    ],
  },
};

export default function AuthorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {children}
    </>
  );
}
