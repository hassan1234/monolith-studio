import { SITE_URL, DC_GEO } from "@/lib/seo";
import type { Metadata } from "next";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ChatWidget from "@/components/ChatWidget";
import BusinessSchema from "@/components/BusinessSchema";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  /* Fallback title only (404 page). Every real page sets its own title,
     description, canonical and share tags through pageMeta in lib/seo.ts.
     Never add a canonical here: pages inherit it, and Google then treats
     them all as copies of that one URL. */
  title: "Monolith | Design, Build & Surfaces in Washington, DC",
  other: {
    "geo.region": "US-DC",
    "geo.placename": "Washington, DC",
    "geo.position": `${DC_GEO.lat};${DC_GEO.lng}`,
    ICBM: `${DC_GEO.lat}, ${DC_GEO.lng}`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <BusinessSchema />
      </head>
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
        {/* GoHighLevel chat widget — suppressed on the enquiry-form pages
            so A2P brand registration stays truthful. See ChatWidget.tsx. */}
        <ChatWidget />
      </body>
    </html>
  );
}
