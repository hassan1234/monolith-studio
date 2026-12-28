import { SITE_URL, DC_GEO } from "@/lib/seo";
import { BUSINESS } from "@/lib/business";
import { services } from "@/lib/services";

const BASE = SITE_URL;

/**
 * LocalBusiness structured data, modelled as a service-area business.
 *
 * No `address` is published here on purpose. The address in lib/business.ts is
 * a registered-agent mailing address in Delaware, filed for A2P 10DLC carrier
 * registration — it is not a studio, and nobody is served from it. Publishing
 * it as the business location would tell Google this is a Delaware business
 * and work directly against ranking in DC, Virginia and Maryland. Service-area
 * businesses without a public storefront use `areaServed` instead, which is
 * also how the Google Business Profile should be configured.
 *
 * `legalName` carries the registered entity so the markup stays truthful about
 * who owns the brand.
 */
export default function BusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${BASE}/#business`,
    name: BUSINESS.brand,
    legalName: BUSINESS.legalName,
    url: BASE,
    logo: `${BASE}/monolith-logo-512.png`,
    image: ["home", "design", "build", "surfaces"].map((n) => `${BASE}/images/og/${n}.jpg`),
    email: BUSINESS.email,
    telephone: BUSINESS.phoneHref,
    description:
      "Design, build and surfaces studio serving Washington DC, Virginia and Maryland. Kitchen, bathroom and basement remodels, custom millwork, and hand-applied microcement, limewash and plaster.",
    areaServed: [
      {
        "@type": "City",
        name: "Washington, DC",
        geo: { "@type": "GeoCoordinates", latitude: DC_GEO.lat, longitude: DC_GEO.lng },
      },
      { "@type": "State", name: "Virginia" },
      { "@type": "State", name: "Maryland" },
    ],
    knowsAbout: [
      "Interior design",
      "Kitchen remodeling",
      "Bathroom remodeling",
      "Basement finishing",
      "Custom millwork",
      "Microcement",
      "Limewash",
      "Tadelakt",
      "Lime plaster",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.lead,
          url: `${BASE}${s.parentHref}/${s.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
