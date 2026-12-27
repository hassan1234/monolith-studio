// EXAMPLE SPACES, not finished jobs. The copy describes what we can do, so keep
// it free of claims about past clients or completed work until real projects
// and photos replace these.
// Slugs are type-based and permanent (never rename; redirect instead).

export type Project = {
  slug: string;
  title: string;
  category: "Whole Home" | "Kitchen" | "Bathroom" | "Basement" | "Surfaces";
  disciplines: string[];
  summary: string;
  hero: string;
  gallery: string[];
  body: string[];
  scope: string[];
};

export const projects: Project[] = [
  {
    slug: "townhouse-renovation",
    title: "Townhouse Renovation",
    category: "Whole Home",
    disciplines: ["Design", "Build", "Surfaces"],
    summary: "A townhouse reworked as one warm, connected home — designed, built and finished by a single team.",
    hero: "/images/build-modern-kitchen.jpg",
    gallery: ["/images/buildtype-living-1.jpg", "/images/design-living-modern.jpg", "/images/buildtype-kitchen-2.jpg"],
    body: [
      "A main floor can open up for entertaining, with custom millwork throughout and one warm material palette running from the kitchen to the living spaces.",
      "When the same team designs and builds, the finished home stays true to the drawings.",
    ],
    scope: ["Full-home design and layout", "Structural reconfiguration", "Custom kitchen and millwork", "Seamless mineral surfaces"],
  },
  {
    slug: "kitchen-remodel",
    title: "Kitchen Remodel",
    category: "Kitchen",
    disciplines: ["Design", "Build"],
    summary: "A bright kitchen with a natural stone island, planned around how you cook.",
    hero: "/images/buildtype-kitchen-1.jpg",
    gallery: ["/images/buildtype-kitchen-2.jpg", "/images/journey-render.jpg"],
    body: [
      "New cabinetry, a natural stone island and a better layout can turn a cramped kitchen into a generous, hard-working room.",
      "We show you the space in 3D before cabinets are ordered, so you can make every decision with confidence.",
    ],
    scope: ["New layout and cabinetry", "Stone countertops and island", "Appliances and utilities", "Lighting and finishes"],
  },
  {
    slug: "bathroom-remodel",
    title: "Bathroom Remodel",
    category: "Bathroom",
    disciplines: ["Build", "Surfaces"],
    summary: "A full bathroom remodel from the studs out, finished in warm tadelakt for a seamless, spa-like feel.",
    hero: "/images/buildtype-bathroom-1.jpg",
    gallery: ["/images/buildtype-bathroom-2.jpg", "/images/fin-tadelakt-1.jpg"],
    body: [
      "It starts with correct waterproofing, then a walk-in shower and a floating oak vanity, with walls finished in hand-polished tadelakt.",
      "The look is warm, tactile and completely jointless.",
    ],
    scope: ["Demolition and waterproofing", "Walk-in shower and vanity", "Tadelakt wall finish", "Brass fixtures and lighting"],
  },
  {
    slug: "basement-renovation",
    title: "Basement Renovation",
    category: "Basement",
    disciplines: ["Design", "Build"],
    summary: "A basement turned into a bar and a dedicated home theatre, fully insulated and finished.",
    hero: "/images/buildtype-basement-1.jpg",
    gallery: ["/images/buildtype-basement-2.jpg"],
    body: [
      "An unused basement can become two genuinely usable rooms: a bar for entertaining, and a dedicated theatre alongside it.",
      "The bar counter is a seamless run of hand-applied microcement with a waterfall return to the floor, set against honed travertine and lit floating shelves.",
      "The theatre is matte black from the walls to the ceiling so nothing reflects back at the screen, with carpeted steps down to the seating.",
    ],
    scope: ["Insulation, plumbing and electrical", "Microcement bar and home theatre", "Built-in millwork and recessed screen wall", "Carpeted riser, lighting and flooring"],
  },
  {
    slug: "microcement-surfaces",
    title: "Microcement Surfaces",
    category: "Surfaces",
    disciplines: ["Surfaces"],
    summary: "Seamless microcement floors and walls that bring an open-plan level together.",
    hero: "/images/fin-microcement-1.jpg",
    gallery: ["/images/surfaces-1.jpg", "/images/fin-limewash-1.jpg"],
    body: [
      "Continuous microcement across the floors and key walls ties a whole level together in one warm, jointless plane.",
      "Sealed for daily life, it is as durable as it is calm to look at.",
    ],
    scope: ["Microcement floors and walls", "Warm neutral palette", "Sealed and protected", "Feature limewash walls"],
  },
];

export const projectCategories = ["All", "Whole Home", "Kitchen", "Bathroom", "Basement", "Surfaces"] as const;

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
