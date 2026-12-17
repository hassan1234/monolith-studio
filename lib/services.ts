export type PaletteColor = {
  /** Shown under the swatch. */
  name: string;
  /** Swatch fill — approximates the finish so the button reads before the photo loads. */
  hex: string;
  /** Close-up of a plain wall in this color and finish. */
  image: string;
};

export type Service = {
  slug: string;
  discipline: "design" | "build" | "surfaces";
  parentHref: string;
  parentLabel: string;
  title: string;
  lead: string;
  body: string[];
  included: string[];
  /** At least two: ServiceDetail renders images[0] and images[1] directly.
      Any beyond the second are extra gallery slides. */
  images: [string, string, ...string[]];
  /** Surfaces only: real color options available in this finish. */
  palette?: PaletteColor[];
  /**
   * Longer explanatory copy under its own headings, rendered after `body`.
   *
   * `body` is the short intro that sits beside the "What's included" list, so
   * it has to stay brief. Detail that answers what a client actually asks —
   * what the material is, where it works, how it goes on — belongs here, where
   * each part gets an h2 a reader can skim and a search engine can read.
   */
  sections?: { h: string; p: string[] }[];
  /** Optional numbered process section, rendered only when present. */
  stages?: { n: string; h: string; p: string }[];
  /** Heading for the stages section; falls back to a generic one. */
  stagesTitle?: string;
  microcementStudio?: boolean;
};

export const services: Service[] = [
  // ── Design ──────────────────────────────────────────────
  {
    slug: "interior-design", discipline: "design", parentHref: "/design", parentLabel: "Design",
    title: "Interior Design",
    lead: "Considered, modern interiors designed around how you live — every room resolved from layout to the last styling detail.",
    body: [
      "We design complete interiors — kitchens, living spaces, bedrooms, bathrooms and everything between — balancing proportion, materials and light into rooms that feel effortless to be in.",
      "From first concept and mood boards to detailed, buildable drawings, every decision is made with the finished feeling in mind, not just the plan.",
    ],
    included: ["Full room and whole-home schemes", "Material, color and lighting design", "Custom millwork and furniture layouts", "Detailed drawings ready to build"],
    images: ["/images/design-living-modern.jpg", "/images/style-japandi-interior.jpg"],
  },
  {
    slug: "exterior-design", discipline: "design", parentHref: "/design", parentLabel: "Design",
    title: "Exterior Design",
    lead: "The spaces outside your walls, designed with the same care as within — patios, courtyards, gardens and facades.",
    body: [
      "We shape outdoor rooms and building exteriors that feel like a natural extension of the home: warm materials, considered planting and a seamless flow from inside to out.",
      "Whether it is a backyard retreat or the face your home shows the street, we design it to belong.",
    ],
    included: ["Patios, courtyards and outdoor living", "Landscaping and planting concepts", "Facade and cladding design", "Outdoor lighting and materials"],
    images: ["/images/exterior-1.jpg", "/images/exterior-2.jpg"],
  },
  {
    slug: "space-planning", discipline: "design", parentHref: "/design", parentLabel: "Design",
    title: "Space Planning",
    lead: "The invisible work that makes a home feel effortless — flow, proportion and function resolved before anything is built.",
    body: [
      "We map how you move through a space and optimize every square foot for the way you actually live, testing structural possibilities before committing a line to paper.",
      "Good planning is the difference between a room that works and one you quietly fight with every day.",
    ],
    included: ["Layout and circulation studies", "Structural and functional feasibility", "Furniture and fixture planning", "Scaled floor plans and elevations"],
    images: ["/images/journey-plan.jpg", "/images/journey-moodboard.jpg"],
  },
  {
    slug: "3d-visualization", discipline: "design", parentHref: "/design", parentLabel: "Design",
    title: "3D Visualization",
    lead: "See your exact space before it exists — photorealistic renderings that turn a plan into something you can feel.",
    body: [
      "We create realistic 3D renderings of your design so you can walk through material, light and layout decisions with total confidence, long before the build begins.",
      "Alongside the visuals we finalize exact technical specifications for a flawless handoff to construction.",
    ],
    included: ["Photorealistic 3D renderings", "Material and lighting studies", "Design sign-off before build", "Technical specifications and schedules"],
    images: ["/images/journey-render.jpg", "/images/journey-plan.jpg"],
  },

  // ── Build ───────────────────────────────────────────────
  {
    slug: "kitchen-remodel", discipline: "build", parentHref: "/build", parentLabel: "Build",
    title: "Kitchen Remodel",
    lead: "The whole kitchen rebuilt around how you cook — new layout, cabinetry, countertops, appliances and utilities.",
    body: [
      "We strip out the old and build the new: a kitchen planned for the way you actually use it, then constructed and finished to last.",
      "One team handles design through to the final coat, so the result matches the drawing exactly.",
    ],
    included: ["New layouts and cabinetry", "Countertops, backsplashes and tiling", "Appliance and utility installation", "Lighting and final finishes"],
    images: ["/images/buildtype-kitchen-1.jpg", "/images/buildtype-kitchen-2.jpg", "/images/buildtype-kitchen-3.jpg"],
  },
  {
    slug: "bathroom-remodel", discipline: "build", parentHref: "/build", parentLabel: "Build",
    title: "Bathroom Remodel",
    lead: "A full re-do from the studs out — new layout, waterproofing, tiling, vanities, showers and fixtures.",
    body: [
      "We rebuild bathrooms properly: correct waterproofing, precise tiling and custom millwork, so your new bathroom stays as good as the day it was finished.",
      "From a compact ensuite to a spa-like main bathroom, every detail is resolved.",
    ],
    included: ["New layouts and waterproofing", "Tiling, vanities and fixtures", "Walk-in showers and tubs", "Heating, lighting and ventilation"],
    images: ["/images/buildtype-bathroom-1.jpg", "/images/buildtype-bathroom-2.jpg", "/images/buildtype-bathroom-3.jpg"],
  },
  {
    slug: "basement-renovation", discipline: "build", parentHref: "/build", parentLabel: "Build",
    title: "Basement Renovation",
    lead: "Unused space turned into a proper room — a living room, media room, gym or guest suite, fully finished.",
    body: [
      "We transform basements into warm, usable rooms — handling insulation, lighting, millwork and finishes so the space feels like a natural part of the home, not an afterthought.",
      "Damp, low ceilings and awkward services are all part of the brief.",
    ],
    included: ["Living rooms, media rooms and gyms", "Guest suites and home offices", "Insulation, lighting, plumbing and electrical", "Built-in millwork and finishes"],
    images: ["/images/buildtype-basement-1.jpg", "/images/buildtype-basement-2.jpg"],
  },
  {
    slug: "living-spaces", discipline: "build", parentHref: "/build", parentLabel: "Build",
    title: "Living Spaces",
    lead: "Reconfigured layouts, built-in millwork, fireplaces and feature walls that change how a room lives.",
    body: [
      "We rework living and dining spaces — opening up plans, adding built-ins and feature walls, and rebuilding the everyday rooms around how you gather.",
      "Structural changes and finishing details, all under one team.",
    ],
    included: ["Open-plan reconfigurations", "Built-in shelving and media walls", "Fireplaces and feature walls", "Flooring, lighting and finishes"],
    images: ["/images/buildtype-living-1.jpg", "/images/buildtype-living-2.jpg"],
  },
  {
    slug: "whole-home", discipline: "build", parentHref: "/build", parentLabel: "Build",
    title: "Whole-Home Renovation",
    lead: "Larger projects taken on end to end — from opening up plans to the final coat of paint.",
    body: [
      "When it is the whole house, one coherent team keeps every room, service and finish pulling in the same direction — no gaps between trades, no lost intent.",
      "We manage the schedule from demolition to final walkthrough.",
    ],
    included: ["Full-home design and build", "Structural and layout changes", "All rooms, services and finishes", "End-to-end project management"],
    images: ["/images/build-modern-kitchen.jpg", "/images/buildtype-living-1.jpg"],
  },
  {
    slug: "custom-home-builds", discipline: "build", parentHref: "/build", parentLabel: "Build",
    title: "Custom Home Builds",
    lead: "A house built from the ground up — designed, constructed and finished by one team.",
    body: [
      "Building new means every decision is yours from the first line — how the plan works, where the light lands, how the rooms connect.",
      "Structure, utilities and finishes get resolved together, by one team. Move a wall and you move a beam, a circuit and a tile layout, so the call gets made once.",
      "We start with the site and a realistic budget. Only then do we draw.",
    ],
    included: ["Site feasibility and budgeting", "Design, layout and 3D renderings", "Foundations, framing and envelope", "Plumbing, electrical and HVAC", "Cabinetry, millwork and built-ins", "Hand-applied surface finishes"],
    stagesTitle: "From empty site to finished house.",
    stages: [
      { n: "01", h: "Feasibility", p: "What the plot allows, and what is realistic for your budget — before anything is drawn." },
      { n: "02", h: "Design", p: "Plans, elevations and material selections worked up with you, then rendered in 3D so you can walk through the house long before it exists." },
      { n: "03", h: "Approvals", p: "Drawings developed to permit-set level, with submissions and inspections coordinated for you." },
      { n: "04", h: "Structure", p: "Foundations, framing, roof and envelope — the house made weathertight before anything goes inside it." },
      { n: "05", h: "Fit-out", p: "Utilities roughed in first, then cabinetry, millwork, tiling and built-ins — all set out to the drawing." },
      { n: "06", h: "Finish", p: "Hand-applied surfaces, lighting, hardware, a final punch list and a clean handoff." },
    ],
    images: ["/images/custom-home-1.jpg", "/images/custom-home-2.jpg"],
  },

  // ── Surfaces ────────────────────────────────────────────
  {
    slug: "microcement", discipline: "surfaces", parentHref: "/surfaces", parentLabel: "Surfaces",
    title: "Microcement",
    lead: "Seamless, durable mineral surfaces poured over floors, walls and millwork — jointless and quietly tactile.",
    body: [
      "A thin cementitious coat applied by hand over almost any substrate, microcement turns floors, walls and even furniture into continuous, grout-free planes.",
      "Waterproof and durable, it suits everything from wet rooms to high-traffic floors — and it has its own dedicated studio.",
    ],
    included: ["Floors, walls and wet rooms", "Seamless, jointless surfaces", "A range of warm neutral tones", "Sealed and protected for daily life"],
    sections: [
      {
        h: "What microcement is",
        p: [
          "Microcement is a thin cementitious coating, applied by hand in several layers over an existing surface. The total build-up is usually only two to three millimetres, which is what makes it so useful in a renovation: it can go over tile, concrete, screed, plasterboard or plywood without taking up height, so doorways, thresholds and skirting lines stay where they are.",
          "Because it is troweled rather than laid, there are no joints and no grout. A floor runs into a wall, up into a shower, across a vanity, as one continuous plane. That seamlessness is the point of the material — and it is also why the preparation underneath matters more than the finish on top.",
        ],
      },
      {
        h: "Where it works",
        p: [
          "Floors, walls, wet rooms, showers, vanities, kitchen islands, stair treads and built-in furniture. It is compatible with underfloor heating, and in a shower it is genuinely waterproof once the system beneath it has been correctly tanked.",
          "Where it does not work is over anything that moves. Microcement is bonded to its substrate, so if that substrate flexes or cracks, the surface will telegraph it. A floor or wall that moves has to be made sound before anything goes over it.",
        ],
      },
      {
        h: "How it is applied",
        p: [
          "Preparation comes first. The existing surface is assessed, cleaned, repaired and primed, and over most substrates a reinforcing mesh is embedded into the first coat to control movement.",
          "The base coats follow, each troweled thin and left to cure before the next. Then the finish coats are worked to the texture and tone chosen, and the surface is sealed — usually a polyurethane system, specified for how the room is actually used, since a shower and a living room floor do not want the same thing.",
        ],
      },
      {
        h: "Living with it",
        p: [
          "Sealed microcement handles daily use, water and foot traffic. Clean it with a pH-neutral cleaner and avoid anything abrasive or acidic, which attacks the sealer rather than the surface itself.",
          "Damage can be patched and re-sealed in place. That is one practical advantage over tile, where a single cracked piece means matching a batch that may no longer be made.",
        ],
      },
      {
        h: "Microcement or tile",
        p: [
          "Tile is cheaper by the square metre and simpler to repair one unit at a time. Microcement asks more of the installer and costs more up front, and in return there are no grout lines to clean, no height added to the floor, and a surface that reads as a single piece.",
          "In a small bathroom the difference is most obvious. Losing the grid of tile and grout removes the thing that was visually chopping the room up, and the space reads larger than it measures.",
        ],
      },
      {
        h: "Choosing a colour",
        p: [
          "Samples are prepared in your own space and in your own light before anything is committed. Tone shifts more than people expect between a north-facing bathroom and a room that gets direct sun, and a colour chosen from a chart in a showroom often is not the colour you wanted at home.",
        ],
      },
    ],
    images: ["/images/fin-microcement-1.jpg", "/images/fin-microcement-2.jpg"],
    palette: [
      { name: "Pearl Grey", hex: "#BFBEBF", image: "/images/palette/microcement-pearl-grey.jpg" },
      { name: "Bone", hex: "#CCC6BB", image: "/images/palette/microcement-bone.jpg" },
      { name: "Sand", hex: "#C6B29A", image: "/images/palette/microcement-sand.jpg" },
      { name: "Graphite", hex: "#565556", image: "/images/palette/microcement-graphite.jpg" },
    ],
    microcementStudio: true,
  },
  {
    slug: "limewash", discipline: "surfaces", parentHref: "/surfaces", parentLabel: "Surfaces",
    title: "Limewash",
    lead: "A breathable mineral wash with cloudy depth and gentle movement — matte, chalky and full of character.",
    body: [
      "Brushed on in thin layers, limewash dries to a soft, chalky matte with cloudy tonal shifts that flat paint can never reach.",
      "Breathable and natural, it only mellows with age.",
    ],
    included: ["Walls and feature surfaces", "Soft, cloudy matte finish", "Warm neutral and tinted tones", "Breathable, natural mineral paint"],
    sections: [
      {
        h: "What limewash is",
        p: [
          "Limewash is slaked lime thinned with water and coloured with mineral pigment. It is brushed on in thin coats, and rather than sitting on the wall as a film the way paint does, it soaks in and sets as part of the surface.",
          "That is where the look comes from. The brush leaves soft movement, and the lime dries unevenly, so the wall shifts in tone as the light moves across it. Flat paint cannot do this, because flat paint is a uniform plastic layer.",
        ],
      },
      {
        h: "Where it works",
        p: [
          "Plaster, brick, stone and masonry take limewash readily. It is breathable, so it lets a wall release moisture instead of trapping it behind a sealed film — which is why it suits older buildings and solid walls particularly well.",
          "It is a wall finish rather than a hard-wearing one. For a shower or a splashback, tadelakt or microcement is the right material instead.",
        ],
      },
      {
        h: "Living with it",
        p: [
          "Limewash ages rather than wears. It mellows and softens, and marks tend to settle into the surface rather than sitting on top of it as damage. Many people prefer it after a few years to the day it went on.",
          "It can be refreshed with another coat straight over the existing finish, with no stripping or sanding first.",
        ],
      },
    ],
    images: ["/images/fin-limewash-1.jpg", "/images/fin-limewash-2.jpg"],
    palette: [
      { name: "Chalk White", hex: "#DDDDDD", image: "/images/palette/limewash-chalk-white.jpg" },
      { name: "Oatmeal", hex: "#BEB5A7", image: "/images/palette/limewash-oatmeal.jpg" },
      { name: "Clay Rose", hex: "#B37567", image: "/images/palette/limewash-clay-rose.jpg" },
      { name: "Sage", hex: "#929785", image: "/images/palette/limewash-sage.jpg" },
    ],
  },
  {
    slug: "tadelakt", discipline: "surfaces", parentHref: "/surfaces", parentLabel: "Surfaces",
    title: "Tadelakt",
    lead: "A traditional polished lime finish, naturally waterproof and seamless — warm, tactile and made for wet rooms.",
    body: [
      "Burnished and sealed by hand, tadelakt is a centuries-old lime finish that is naturally waterproof and completely seamless.",
      "Warm and organic, it is beautifully suited to showers, wet rooms and basins where tile would normally go.",
    ],
    included: ["Showers and wet rooms", "Seamless, waterproof surface", "Warm earthy tones", "Subtle hand-polished sheen"],
    sections: [
      {
        h: "What tadelakt is",
        p: [
          "Tadelakt is a lime plaster from Morocco, used in hammams for centuries. It is applied by hand, then compressed and polished with a smooth stone while it is still setting, which closes the surface and gives it its low sheen.",
          "The last step is what makes it waterproof. The polished plaster is treated with olive-oil soap, which reacts with the lime and forms a water-repellent layer within the material itself, rather than a coating sitting on top of it.",
        ],
      },
      {
        h: "Where it works",
        p: [
          "Showers, wet rooms, basins, bath surrounds and steam rooms. There is no grout and no joints, so a shower can run as one continuous surface from floor to ceiling, including the curves.",
          "It also works beautifully on a basin or a bath that has been formed in place, where a seamless material does something tile cannot.",
        ],
      },
      {
        h: "Living with it",
        p: [
          "Tadelakt wants soap rather than detergent. Washing it with a mild natural soap maintains the same reaction that waterproofed it in the first place, so cleaning it and caring for it are the same action.",
          "Avoid anything acidic or abrasive. Limescale removers and bathroom sprays attack lime directly.",
        ],
      },
    ],
    images: ["/images/fin-tadelakt-1.jpg", "/images/fin-tadelakt-2.jpg"],
    palette: [
      { name: "Natural Ivory", hex: "#DFDAD1", image: "/images/palette/tadelakt-natural-ivory.jpg" },
      { name: "Ochre", hex: "#CF9636", image: "/images/palette/tadelakt-ochre.jpg" },
      { name: "Terracotta Rose", hex: "#C58D78", image: "/images/palette/tadelakt-terracotta-rose.jpg" },
      { name: "Charcoal", hex: "#58585A", image: "/images/palette/tadelakt-charcoal.jpg" },
    ],
  },
  {
    slug: "lime-plaster", discipline: "surfaces", parentHref: "/surfaces", parentLabel: "Surfaces",
    title: "Lime Plaster",
    lead: "Hand-applied, breathable lime with a soft matte texture and gentle mineral movement — timeless and natural.",
    body: [
      "A traditional, breathable finish with a soft matte texture and gentle movement, lime plaster regulates humidity and ages gracefully.",
      "It brings warmth and depth to walls without a hint of plastic sheen.",
    ],
    included: ["Interior walls and ceilings", "Soft matte mineral texture", "Breathable and humidity-regulating", "Warm, timeless tones"],
    sections: [
      {
        h: "What lime plaster is",
        p: [
          "Lime plaster is one of the oldest wall finishes there is: lime, aggregate and water, applied by hand and left to carbonate slowly into a hard mineral surface. It has been used for thousands of years, and the buildings it was used on are still standing.",
          "Troweled on, it keeps the texture of the hand that applied it — soft undulation across the wall, and a depth that comes from the material rather than from a paint effect.",
        ],
      },
      {
        h: "Where it works",
        p: [
          "Interior walls and ceilings throughout a house. Lime is breathable and buffers humidity, taking up moisture when a room is damp and releasing it when the air dries, which helps in bathrooms and in older solid-walled buildings.",
          "It is naturally alkaline, which discourages mould from taking hold — a practical reason it suits rooms that get steamy.",
        ],
      },
      {
        h: "Living with it",
        p: [
          "Lime hardens for years after it goes on, so the surface gets tougher with time rather than tired. Knocks and marks tend to read as patina.",
          "It can be patched and reworked in place, and because the material is the colour rather than a layer on top, repairs disappear in a way patched paint rarely does.",
        ],
      },
    ],
    images: ["/images/fin-lime-1.jpg", "/images/fin-lime-2.jpg"],
    palette: [
      { name: "Marble White", hex: "#D5D3CF", image: "/images/palette/lime-plaster-marble-white.jpg" },
      { name: "Sand", hex: "#C4B296", image: "/images/palette/lime-plaster-sand.jpg" },
      { name: "Greige", hex: "#B1ACA3", image: "/images/palette/lime-plaster-greige.jpg" },
      { name: "Umber", hex: "#573E30", image: "/images/palette/lime-plaster-umber.jpg" },
    ],
  },
  {
    slug: "vanishing-plaster", discipline: "surfaces", parentHref: "/surfaces", parentLabel: "Surfaces",
    title: "Vanishing Plaster",
    lead: "A polished plaster finish worked to a smooth, near-seamless surface with a subtle sheen and stone-like depth.",
    body: [
      "Burnished back to a smooth, near-seamless surface, vanishing plaster carries a subtle sheen and marble-like depth — the light seems to sink into the wall.",
      "Refined and luxurious, it is the most elegant of the mineral finishes.",
    ],
    included: ["Feature walls and refined spaces", "Smooth, polished finish", "Subtle sheen and depth", "Marble-like tonal movement"],
    sections: [
      {
        h: "What vanishing plaster is",
        p: [
          "A polished plaster, built up in very thin layers and burnished until the surface closes and takes on a low sheen. It belongs to the same family as Venetian plaster, worked to a smoother and quieter finish.",
          "The name describes the effect. Light does not bounce off it the way it does off paint — it sinks in and comes back softened, so the wall reads as having depth rather than a surface. Up close you see tonal movement like stone; from across the room the wall simply looks deeper than it is.",
        ],
      },
      {
        h: "Where it works",
        p: [
          "Feature walls, entrance halls, living rooms, dining rooms and bedrooms — anywhere a wall is meant to be noticed. It rewards good light, especially raking light from a window or a wash from a concealed strip.",
          "It is a decorative interior finish rather than a working surface. For wet rooms and floors, tadelakt and microcement are built for the job.",
        ],
      },
      {
        h: "Living with it",
        p: [
          "The burnished surface is dense and easy to wipe with a soft damp cloth. It can be waxed for extra protection, which deepens the tone slightly and lifts the sheen.",
          "Because the colour runs through the material rather than sitting on it, scuffs do not expose a different colour underneath the way damaged paint does.",
        ],
      },
    ],
    images: ["/images/fin-vanishing-1.jpg", "/images/fin-vanishing-2.jpg"],
    palette: [
      { name: "Chalk", hex: "#EAEAEA", image: "/images/palette/vanishing-plaster-chalk.jpg" },
      { name: "Bone", hex: "#E3DACE", image: "/images/palette/vanishing-plaster-bone.jpg" },
      { name: "Mushroom", hex: "#9B8D85", image: "/images/palette/vanishing-plaster-mushroom.jpg" },
      { name: "Stone Grey", hex: "#A09D9D", image: "/images/palette/vanishing-plaster-stone-grey.jpg" },
    ],
  },
  {
    slug: "palette", discipline: "surfaces", parentHref: "/surfaces", parentLabel: "Surfaces",
    title: "Pigment & Palette",
    lead: "Color worked into the material itself — from soft neutrals to deep, saturated tones — so a finish keeps its depth and never simply wears off.",
    body: [
      "Every finish can be tinted with mineral pigment, so color lives in the material rather than sitting on top of it.",
      "We build custom palettes with you, from the softest warm neutrals to rich, saturated tones.",
    ],
    included: ["Custom color matching", "Pigment through the material", "Soft neutrals to deep tones", "Color that ages gracefully"],
    images: ["/images/fin-pigment-1.jpg", "/images/fin-pigment-2.jpg"],
    palette: [
      { name: "Ochre", hex: "#D1962C", image: "/images/palette/palette-ochre.jpg" },
      { name: "Terracotta", hex: "#CA7954", image: "/images/palette/palette-terracotta.jpg" },
      { name: "Olive", hex: "#787352", image: "/images/palette/palette-olive.jpg" },
      { name: "Indigo", hex: "#3D5177", image: "/images/palette/palette-indigo.jpg" },
    ],
  },
];

export function servicesByDiscipline(discipline: Service["discipline"]) {
  return services.filter((s) => s.discipline === discipline);
}

export function getService(discipline: Service["discipline"], slug: string) {
  return services.find((s) => s.discipline === discipline && s.slug === slug);
}
