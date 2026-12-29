import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import StyleGrid, { type StyleItem } from "@/components/StyleGrid";
import { servicesByDiscipline } from "@/lib/services";

export const metadata: Metadata = pageMeta("/design");

const styleItems: StyleItem[] = [
  { src: "/images/style-classic-living-olive-tree-wide.jpg", style: "Modern Classic", alt: "Modern classic living room with panelled walls, a tall olive tree in a stone pot, a curved ivory boucle sofa, olive velvet lounge chairs and a honed black marble coffee table" },
  { src: "/images/style-classic-living-navy-wide.jpg", style: "Modern Classic", alt: "Modern classic living room with an ornate plaster cornice, a curved navy velvet sofa, boucle chairs and a round travertine coffee table" },
  { src: "/images/style-classic-dining-wide.jpg", style: "Modern Classic", alt: "Modern classic dining room with an oval burgundy marble table, burgundy velvet chairs, an alabaster chandelier and a carved marble fireplace" },
  { src: "/images/style-classic-bedroom-wide.jpg", style: "Modern Classic", alt: "Modern classic bedroom with a landscape mural in a lit arched recess, a dusty rose velvet bed, brass ring pendants and panelled walls" },
  { src: "/images/style-organic-living-grasscloth.jpg", style: "Organic Modern", alt: "Organic modern living room with grasscloth walls, a chocolate velvet sofa, ivory boucle chairs, nested travertine and oak coffee tables, an abstract painting and an olive tree" },
  { src: "/images/style-organic-entry.jpg", style: "Organic Modern", alt: "Organic modern entryway with a blackened oak console on pebble-shaped legs, a freeform wood mirror, grasscloth walls and petal-pattern marble tile", whole: true },
  { src: "/images/style-organic-bedroom-wide.jpg", style: "Organic Modern", alt: "Organic modern bedroom with a curved boucle headboard, linen bedding, grasscloth walls and a plaster relief artwork" },
  { src: "/images/style-contemporary-living-burgundy-wide.jpg", style: "Warm Contemporary", alt: "Warm contemporary living room with a burgundy plaster wall, a curved cream sofa, a round walnut coffee table and a sculptural linen pendant" },
  { src: "/images/style-contemporary-living-art-wide.jpg", style: "Warm Contemporary", alt: "Warm contemporary living room with three black and cream abstract paintings, a linen sectional, a round black oak coffee table and built-in plaster shelves" },
];

const journey = [
  {
    h: "Space Planning & Layout",
    img: "/images/journey-plan.jpg",
    alt: "Architectural floor plan and layout",
    p: "We map out your spatial flow, structural possibilities, and functional layouts. Every square foot is optimized for the way you live.",
  },
  {
    h: "Curation & Mood Boards",
    img: "/images/journey-moodboard.jpg",
    alt: "Flat lay of fabric, paint and surface samples",
    p: "We bring your aesthetic to life. Using digital mood boards and physical material trays, we seamlessly pair interior styling with the perfect architectural finishes.",
  },
  {
    h: "3D Renderings & Specifications",
    img: "/images/journey-render.jpg",
    alt: "Photorealistic 3D interior rendering",
    p: "See your exact space before it exists. We create realistic 3D renderings and finalize exact technical specifications, ensuring a flawless handoff to execution.",
  },
];

export default function DesignPage() {
  return (
    <main>
      <header className="page-hero">
        <div className="page-hero__img">
          <Image src="/images/design-hero.jpg" alt="Interior design of a double-height living room with walnut panelling, a burgundy marble fireplace and a curved rust sofa" fill priority sizes="100vw" />
        </div>
        <span className="page-hero__scrim" aria-hidden="true" />
        <div className="page-hero__inner">
          <span className="eyebrow">Interior &amp; Exterior Design</span>
          <h1>Design</h1>
          <p className="page-hero__lead">
            We design the spaces you live in — inside and out, in the style that
            suits you.
          </p>
        </div>
      </header>

      {/* Explore Our Styles */}
      <section className="capabilities">
        <div className="wrap">
          <div className="capabilities__head">
            <span className="eyebrow">Explore Our Styles</span>
            <h2>Find the language that fits your home.</h2>
          </div>
          <StyleGrid
            items={styleItems}
            styles={["Modern Classic", "Organic Modern", "Warm Contemporary"]}
          />
        </div>
      </section>

      {/* The Design Journey */}
      <section className="capabilities" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="capabilities__head">
            <span className="eyebrow">How We Work</span>
            <h2>The Design Journey.</h2>
          </div>
          <div className="journey">
            {journey.map((s) => (
              <div className="journey__step" key={s.h}>
                <div className="journey__media">
                  <Image src={s.img} alt={s.alt} width={1200} height={900} />
                </div>
                <div>
                  <h3>{s.h}</h3>
                  <p>{s.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore — service sub-pages */}
      <section className="capabilities" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="capabilities__head">
            <span className="eyebrow">Explore in detail</span>
            <h2>Design services.</h2>
          </div>
          <div className="svc-more">
            {servicesByDiscipline("design").map((s) => (
              <Link key={s.slug} href={`${s.parentHref}/${s.slug}`} className="svc-more__item">
                <span>{s.title}</span>
                <span className="svc-more__arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="wrap">
        <div className="callout">
          <div>
            <span className="eyebrow">Start your project</span>
            <h2>Let&rsquo;s design your space.</h2>
            <p>
              Tell us about the room — or the whole home — you want to
              transform, and we will take it from there.
            </p>
          </div>
          <div>
            <Link className="btn" href="/contact/start-a-project">
              Start a project ↗
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
