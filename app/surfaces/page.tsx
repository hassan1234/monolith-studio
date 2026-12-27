import type { Metadata } from "next";
import Image from "next/image";
import BuildTypes, { type BuildType } from "@/components/BuildTypes";
import { servicesByDiscipline } from "@/lib/services";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Surfaces — Monolith",
  description:
    "Hand-applied mineral finishes at Monolith — microcement, limewash, vanishing plaster, tadelakt, lime plaster and pigmented finishes, with our surfaces journey.",
};

const finishes: BuildType[] = [
  {
    name: "Microcement",
    blurb: "A thin, durable cementitious coat applied over floors, walls and millwork. Completely seamless — no grout lines, no joints — with a smooth, quietly tactile surface.",
    images: ["/images/fin-microcement-1.jpg", "/images/fin-microcement-2.jpg"],
  },
  {
    name: "Limewash",
    blurb: "A breathable mineral wash brushed on in thin layers, drying to a soft, chalky matte with cloudy movement and gentle tonal shifts — full of depth and character.",
    images: ["/images/fin-limewash-1.jpg", "/images/fin-limewash-2.jpg"],
  },
  {
    name: "Vanishing Plaster",
    blurb: "A polished plaster finish burnished to a smooth, near-seamless surface with a subtle sheen and marble-like depth — the light seems to sink into the wall.",
    images: ["/images/fin-vanishing-1.jpg", "/images/fin-vanishing-2.jpg"],
  },
  {
    name: "Tadelakt",
    blurb: "A traditional polished lime finish, naturally waterproof and seamless — warm and tactile, and beautifully suited to showers and wet rooms.",
    images: ["/images/fin-tadelakt-1.jpg", "/images/fin-tadelakt-2.jpg"],
  },
  {
    name: "Lime Plaster",
    blurb: "Hand-applied, breathable lime with a soft matte texture and gentle mineral movement — a timeless, natural finish that ages gracefully.",
    images: ["/images/fin-lime-1.jpg", "/images/fin-lime-2.jpg"],
  },
  {
    name: "Pigment & Color",
    blurb: "Color worked into the material itself rather than painted on top — from soft neutrals to deep, saturated tones — so the finish keeps its depth and never simply wears off.",
    images: ["/images/fin-pigment-1.jpg", "/images/fin-pigment-2.jpg"],
  },
];

const journey = [
  {
    h: "Sample & Select",
    img: "/images/surface-journey-sample-v2.jpg",
    alt: "Mineral finish samples",
    p: "We prepare finish samples in your space and light, so you can choose the exact material, tone and sheen with confidence.",
  },
  {
    h: "Prepare",
    img: "/images/surface-journey-prepare.jpg",
    alt: "A wall being prepared for a mineral finish",
    p: "Substrates are assessed, repaired and primed — the groundwork a flawless mineral finish depends on.",
  },
  {
    h: "Apply by Hand",
    img: "/images/surface-journey-apply.jpg",
    alt: "Mineral plaster being hand-troweled onto a wall",
    p: "Built up by hand in thin layers, worked and burnished to the exact texture and depth agreed.",
  },
  {
    h: "Seal & Protect",
    img: "/images/surface-journey-seal.jpg",
    alt: "A finished, sealed mineral surface",
    p: "Protective mineral seals for wet and high-traffic areas, with simple guidance for a lifetime of care.",
  },
];

export default function SurfacesPage() {
  return (
    <main>
      <header className="page-hero">
        <div className="page-hero__img" aria-hidden="true">
          <Image src="/images/surfaces-hero.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <span className="page-hero__scrim" aria-hidden="true" />
        <div className="page-hero__inner">
          <span className="eyebrow">Surfaces &amp; Finishes</span>
          <h1>Surfaces</h1>
          <p className="page-hero__lead">
            Seamless, hand-applied mineral finishes — the final, tactile layer
            that gives a space its character and calm.
          </p>
        </div>
      </header>

      {/* The finishes — clickable options */}
      <section className="capabilities">
        <div className="wrap">
          <div className="capabilities__head">
            <span className="eyebrow">The Finishes</span>
            <h2>A finish for every surface.</h2>
          </div>
          <BuildTypes types={finishes} />
        </div>
      </section>

      {/* The Surfaces Journey */}
      <section className="capabilities" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="capabilities__head">
            <span className="eyebrow">How We Work</span>
            <h2>The Surfaces Journey.</h2>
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
            <h2>Surfaces services.</h2>
          </div>
          <div className="svc-more">
            {servicesByDiscipline("surfaces").map((s) => (
              <Link key={s.slug} href={`${s.parentHref}/${s.slug}`} className="svc-more__item">
                <span>{s.title}</span>
                <span className="svc-more__arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA, with a secondary link to the microcement studio */}
      <section className="wrap">
        <div className="callout">
          <div>
            <span className="eyebrow">Start your project</span>
            <h2>Let&rsquo;s find the right finish for your space.</h2>
            <p>
              Tell us about the room and the feel you want. For microcement on
              its own, you can also visit our dedicated studio.
            </p>
          </div>
          <div className="callout__actions">
            <Link className="btn" href="/contact/start-a-project">
              Start a project ↗
            </Link>
            <a
              className="callout__link"
              href="https://monolithmicrocement.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Monolith Microcement ↗
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
