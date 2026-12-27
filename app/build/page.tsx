import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import BuildTypes, { type BuildType } from "@/components/BuildTypes";
import { servicesByDiscipline } from "@/lib/services";

export const metadata: Metadata = {
  title: "Build — Monolith",
  description:
    "Interior remodels and full home renovations at Monolith — kitchens, bathrooms, living spaces and basements, taken from survey to finish.",
};

const buildTypes: BuildType[] = [
  {
    name: "Kitchen Remodels",
    blurb: "New layouts, cabinetry, countertops, appliances and utilities — the whole kitchen rebuilt around how you cook.",
    images: [
      { src: "/images/buildtype-kitchen-walnut.jpg", alt: "Dark walnut kitchen with a taupe stone waterfall island, matching stone backsplash, bronze pendants and linen counter stools" },
      { src: "/images/buildtype-kitchen-2.jpg", alt: "Light oak and cream kitchen remodel with a marble waterfall island, induction hob and counter stools under a skylight" },
      { src: "/images/buildtype-kitchen-3.jpg", alt: "Walnut kitchen island with a built-in upholstered dining booth and a round walnut table" },
      { src: "/images/buildtype-kitchen-1.jpg", alt: "White kitchen remodel with a marble-topped island, brass hardware and a farmhouse sink beneath the window" },
    ],
  },
  {
    name: "Bathroom Remodels",
    blurb: "A full re-do: new layout, waterproofing, tiling, vanities, showers and fixtures, upgraded from the studs out.",
    images: [
      { src: "/images/buildtype-bathroom-1.jpg", alt: "Primary bathroom remodel with a floating double vanity, glass-enclosed walk-in shower and a freestanding tub by the window" },
      { src: "/images/buildtype-bathroom-2.jpg", alt: "Stone-tiled bathroom with a walk-in shower behind a frameless glass screen and a fluted double vanity with twin mirrors" },
      { src: "/images/buildtype-bathroom-3.jpg", alt: "Double vanity with vessel basins on a concrete counter, round black-framed mirrors and hanging pendant lights" },
    ],
  },
  {
    name: "Living Spaces",
    blurb: "Reconfigured layouts, built-in millwork, fireplaces and feature walls that change how a room lives.",
    images: [
      { src: "/images/buildtype-living-1.jpg", alt: "Curved microcement feature wall with a linear gas fire set flush into it, a cantilevered travertine bench running the length of the wall and recessed oak shelves" },
      { src: "/images/buildtype-living-2.jpg", alt: "Built-in media wall with a raised plaster panel, fluted oak bay and a cantilevered oak credenza" },
    ],
  },
  {
    name: "Basements",
    blurb: "Unused space turned into a proper room — living room, media room, gym or guest suite, fully finished.",
    images: [
      { src: "/images/buildtype-basement-1.jpg", alt: "Basement bar with a seamless microcement counter and waterfall edge, a honed travertine wall, lit floating oak shelves and under-counter wine fridges" },
      { src: "/images/buildtype-basement-2.jpg", alt: "Basement home theatre finished in matte black from walls to ceiling, with a projection screen recessed into the wall, carpeted steps down to reclining seating and a raised quartz-topped bar behind" },
    ],
  },
];

const scope = [
  {
    h: "Structural work",
    p: "Walls out, steel in, new openings formed — with the structural design handled as part of the build.",
  },
  {
    h: "Plumbing and electrical",
    p: "New runs, panels, circuits and lighting set out early, so nothing gets chased into a finished wall.",
  },
  {
    h: "Cabinetry and millwork",
    p: "Cabinetry, wardrobes, media walls and built-in storage — made to the drawing, fitted by the same team.",
  },
  {
    h: "Tiling and waterproofing",
    p: "Correct substrates and tanking before a tile is laid. The part you never see decides how long it lasts.",
  },
  {
    h: "Surfaces and finishes",
    p: "Microcement, limewash, tadelakt and lime plaster, applied in-house — not subcontracted at the end.",
  },
  {
    h: "Lighting and final fit",
    p: "Fixtures, hardware and final adjustments, then a punch list walked with you before handoff.",
  },
];

const onSite = [
  {
    h: "A protected site",
    p: "Floors and adjoining rooms sealed before the first tool comes out, dust controlled at source. You are usually still living here.",
  },
  {
    h: "The same faces throughout",
    p: "The trades who start your project finish it. Nothing gets lost handing over between crews.",
  },
  {
    h: "You always know where it stands",
    p: "One point of contact and a schedule tied to real milestones, so you know what is happening this week.",
  },
];

const journey = [
  {
    h: "Survey",
    img: "/images/build-journey-survey.jpg",
    alt: "Kitchen floor plan and layout survey",
    p: "We assess the space, the structure and what is realistic — then scope the work honestly, so there are no surprises later.",
  },
  {
    h: "Demolition",
    img: "/images/build-journey-stripout.jpg",
    alt: "The old kitchen being stripped out",
    p: "Careful removal of the old, with the site kept clean, protected and controlled throughout — ready for a fresh start.",
  },
  {
    h: "Build",
    img: "/images/build-journey-build.jpg",
    alt: "New cabinetry and structure going in",
    p: "Structure, plumbing and electrical, millwork and tiling built to spec by trades who care about tolerances and get the details right.",
  },
  {
    h: "Finish",
    img: "/images/build-journey-finish.jpg",
    alt: "The finished, move-in-ready kitchen",
    p: "A final punch list, last finishes and a clean handoff — a room that is fully resolved and ready to live in.",
  },
];

export default function BuildPage() {
  return (
    <main>
      <header className="page-hero">
        <div
          className="page-hero__img"
          aria-hidden="true"
          style={{ "--hero-focus-mobile": "72% center" } as React.CSSProperties}
        >
          <Image src="/images/build-hero-walnut.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <span className="page-hero__scrim" aria-hidden="true" />
        <div className="page-hero__inner">
          <span className="eyebrow" style={{ color: "#F1E9DC" }}>Interior Remodels &amp; Builds</span>
          <h1>Build</h1>
          <p className="page-hero__lead">
            We remodel the inside of homes — from a single bathroom to a whole
            floor reconfigured, taken from survey to the final coat.
          </p>
        </div>
      </header>

      {/* What we build — clickable types */}
      <section className="capabilities">
        <div className="wrap">
          <div className="capabilities__head">
            <span className="eyebrow">What we build</span>
            <h2>Full remodels, room by room.</h2>
          </div>
          <BuildTypes types={buildTypes} />
        </div>
      </section>

      {/* What a build covers */}
      <section className="capabilities" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="capabilities__head">
            <span className="eyebrow">What&rsquo;s in scope</span>
            <h2>Everything a remodel actually needs.</h2>
          </div>
          <div className="dgrid">
            {scope.map((c) => (
              <div className="dgrid__item" key={c.h}>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Build Journey */}
      <section className="capabilities" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="capabilities__head">
            <span className="eyebrow">How We Work</span>
            <h2>The Build Journey.</h2>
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

      {/* Living with the work */}
      <section className="capabilities" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="capabilities__head">
            <span className="eyebrow">On site</span>
            <h2>Living with the work.</h2>
          </div>
          <div className="dgrid">
            {onSite.map((c) => (
              <div className="dgrid__item" key={c.h}>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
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
            <h2>Build services.</h2>
          </div>
          <div className="svc-more">
            {servicesByDiscipline("build").map((s) => (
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
            <h2>Ready to remodel?</h2>
            <p>
              Tell us what you want to transform — a single room or the whole
              home — and we will scope it with you.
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
