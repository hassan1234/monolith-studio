import type { Metadata } from "next";

export const SITE_URL = "https://www.monolithstudio.co";

/** City centre of Washington, DC. Marks the area served, not a street address. */
export const DC_GEO = { lat: 38.9072, lng: -77.0369 } as const;

type PageSeo = {
  /** Aim for 60 characters or fewer: service + city first, brand last. */
  title: string;
  /** Aim for 155 characters or fewer. */
  description: string;
  /** File in /public/images/og, 1200x630. */
  og: string;
};

/**
 * Title, description and share image for every page, in one place.
 *
 * Every page must have its own entry: `pageMeta` also sets the canonical URL,
 * and a page without one would be left without a canonical or share tags.
 */
const PAGES = {
  "/": { title: "Interior Design & Remodeling in Washington, DC | Monolith", description: "Design, build and surfaces studio in Washington, DC. Interior design, kitchen, bathroom and basement remodels, microcement, limewash and plaster.", og: "home" },
  "/design": { title: "Interior Design Studio in Washington, DC | Monolith", description: "Interior design in Washington, DC, from space planning to 3D renderings. Explore modern classic, organic modern and warm contemporary interiors.", og: "design" },
  "/build": { title: "Home Remodeling & Renovation in Washington, DC | Monolith", description: "Kitchen, bathroom, basement and whole-home remodeling in Washington, DC. One team takes your home from first survey to final finish.", og: "build" },
  "/surfaces": { title: "Microcement, Limewash & Plaster in Washington, DC | Monolith", description: "Hand-applied microcement, limewash, tadelakt and lime plaster in Washington, DC. Seamless mineral finishes for walls, floors and bathrooms.", og: "surfaces" },
  "/work": { title: "Kitchen, Bathroom & Home Design Ideas | Monolith DC", description: "Explore the kinds of kitchens, bathrooms, basements and whole homes Monolith designs, builds and finishes in Washington, DC.", og: "work" },
  "/areas/washington-dc": { title: "Design-Build Studio in Washington, DC | Monolith", description: "A design-build studio for Washington, DC homes. Interior design, remodeling and specialty surfaces by one team, from Capitol Hill to downtown.", og: "washington-dc" },
  "/studio": { title: "About Our Design-Build Studio in Washington, DC | Monolith", description: "Meet Monolith, a Washington, DC studio with one team for design, build and surfaces, and one point of contact from first sketch to final finish.", og: "studio" },
  "/contact": { title: "Contact Monolith | Interior Design & Remodeling, DC", description: "Call, text or email Monolith about your interior design, remodeling or microcement project in Washington, DC.", og: "home" },
  "/contact/start-a-project": { title: "Start a Remodel or Design Project in DC | Monolith", description: "Tell us about your kitchen, bathroom, basement or whole-home project in Washington, DC and we will scope it with you.", og: "home" },
  "/faq": { title: "Remodeling & Interior Design FAQ, Washington, DC | Monolith", description: "Answers to common questions about remodeling, interior design and hand-applied surface finishes with Monolith in Washington, DC.", og: "studio" },
  "/privacy": { title: "Privacy Policy | Monolith", description: "How Monolith, a design, build and surfaces studio serving Washington, DC, collects, uses and protects the information you share with us.", og: "home" },
  "/terms": { title: "Terms of Service | Monolith", description: "The terms that apply to using the Monolith website and inquiring about our design, build and surfaces services in Washington, DC.", og: "home" },
  "/sms-terms": { title: "Text Messaging Terms | Monolith", description: "How Monolith in Washington, DC uses text messaging: what we send, how to opt in and out, message frequency and costs.", og: "home" },

  "/design/interior-design": { title: "Interior Designer in Washington, DC | Monolith", description: "Interior design for Washington, DC homes. Kitchens, bathrooms, bedrooms and living spaces, resolved from layout to the last styling detail.", og: "interior-design" },
  "/design/exterior-design": { title: "Exterior & Patio Design in Washington, DC | Monolith", description: "Exterior design in Washington, DC. Patios, courtyards, gardens and facades designed as a natural extension of your home.", og: "exterior-design" },
  "/design/space-planning": { title: "Space Planning & Floor Plans in Washington, DC | Monolith", description: "Space planning for Washington, DC homes. Layout, flow and function worked out on paper before anything is built.", og: "space-planning" },
  "/design/3d-visualization": { title: "3D Interior Rendering in Washington, DC | Monolith", description: "Photorealistic 3D interior renderings in Washington, DC. See your exact kitchen, bathroom or living room before it is built.", og: "3d-visualization" },

  "/build/kitchen-remodel": { title: "Kitchen Remodeling in Washington, DC | Monolith", description: "Kitchen remodeling in Washington, DC. New layouts, custom cabinetry, stone countertops and appliances, designed and built by one team.", og: "kitchen-remodel" },
  "/build/bathroom-remodel": { title: "Bathroom Remodeling in Washington, DC | Monolith", description: "Bathroom remodeling in Washington, DC, from the studs out. New layouts, waterproofing, tiling, vanities, walk-in showers and fixtures.", og: "bathroom-remodel" },
  "/build/basement-renovation": { title: "Basement Remodeling & Finishing in Washington, DC | Monolith", description: "Basement finishing and remodeling in Washington, DC. Turn unused space into a living room, home theater, bar, gym or guest suite.", og: "basement-renovation" },
  "/build/living-spaces": { title: "Living Room Remodeling in Washington, DC | Monolith", description: "Living room remodeling in Washington, DC. Reworked layouts, built-in millwork, fireplaces and feature walls made for how you live.", og: "living-spaces" },
  "/build/whole-home": { title: "Whole-Home Renovation in Washington, DC | Monolith", description: "Whole-home renovation in Washington, DC. One team for design and construction, from opening up the floor plan to the final coat of paint.", og: "whole-home" },
  "/build/custom-home-builds": { title: "Custom Home Builder in Washington, DC | Monolith", description: "Custom home building in Washington, DC. A house designed, constructed and finished from the ground up by one team.", og: "custom-home-builds" },

  "/surfaces/microcement": { title: "Microcement Floors & Walls in Washington, DC | Monolith", description: "Microcement in Washington, DC. Seamless, hand-applied floors, walls, showers and counters with no grout lines.", og: "microcement" },
  "/surfaces/limewash": { title: "Limewash Walls in Washington, DC | Monolith", description: "Limewash walls in Washington, DC. A breathable, matte mineral finish with cloudy depth and gentle movement, applied by hand.", og: "limewash" },
  "/surfaces/tadelakt": { title: "Tadelakt Showers & Bathrooms in Washington, DC | Monolith", description: "Tadelakt in Washington, DC. A traditional polished lime plaster, waterproof and seamless, made for showers and bathrooms.", og: "tadelakt" },
  "/surfaces/lime-plaster": { title: "Lime Plaster Walls in Washington, DC | Monolith", description: "Lime plaster walls in Washington, DC. Hand-troweled, breathable plaster with a soft matte texture and natural mineral movement.", og: "lime-plaster" },
  "/surfaces/vanishing-plaster": { title: "Polished Plaster Walls in Washington, DC | Monolith", description: "Vanishing plaster in Washington, DC. A polished plaster wall finish worked to a smooth surface with a subtle sheen and stone-like depth.", og: "vanishing-plaster" },
  "/surfaces/palette": { title: "Pigmented Plaster & Color Finishes in DC | Monolith", description: "Pigmented wall finishes in Washington, DC. Color worked into the plaster itself, from soft neutrals to deep, saturated tones.", og: "palette" },

  "/work/townhouse-renovation": { title: "Townhouse Renovation Ideas in Washington, DC | Monolith", description: "Ideas for a Washington, DC townhouse renovation: an open main floor, custom millwork and one warm material palette throughout.", og: "whole-home" },
  "/work/kitchen-remodel": { title: "Kitchen Design Ideas in Washington, DC | Monolith", description: "Kitchen design ideas for Washington, DC homes: a natural stone island, new cabinetry and a layout planned around how you cook.", og: "kitchen-remodel" },
  "/work/bathroom-remodel": { title: "Bathroom Design Ideas in Washington, DC | Monolith", description: "Bathroom design ideas for Washington, DC homes: a full remodel finished in warm tadelakt for a seamless, spa-like feel.", og: "bathroom-remodel" },
  "/work/basement-renovation": { title: "Basement Bar & Home Theater Ideas in DC | Monolith", description: "Basement ideas for Washington, DC homes: a bar and a dedicated home theater, fully insulated and finished.", og: "basement-renovation" },
  "/work/microcement-surfaces": { title: "Microcement Interior Ideas in Washington, DC | Monolith", description: "Microcement ideas for Washington, DC homes: seamless floors and walls that bring an open-plan level together.", og: "microcement" },
} satisfies Record<string, PageSeo>;

export type SeoPath = keyof typeof PAGES;

/** Full metadata for one page: title, description, canonical, Open Graph and Twitter. */
export function pageMeta(path: string): Metadata {
  const page: PageSeo | undefined = PAGES[path as SeoPath];
  // Fails the build rather than quietly shipping a page with no SEO tags.
  if (!page) throw new Error(`No SEO entry for "${path}" in lib/seo.ts`);

  const { title, description } = page;
  const image = {
    url: `/images/og/${page.og}.jpg`,
    width: 1200,
    height: 630,
    alt: title,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Monolith",
      locale: "en_US",
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
