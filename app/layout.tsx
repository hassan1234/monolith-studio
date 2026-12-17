import type { Metadata } from "next";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ChatWidget from "@/components/ChatWidget";
import BusinessSchema from "@/components/BusinessSchema";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.monolithstudio.co"),
  /* Title and description carry the brand line and the words people search:
     the location and the services. The previous pair had neither. */
  title: "Monolith — Design, Build & Surfaces | Washington DC",
  description:
    "Design, build and surfaces studio in Washington DC. Kitchen, bathroom and basement remodels, custom millwork, and hand-applied microcement, limewash and plaster.",
  alternates: { canonical: "/" },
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
