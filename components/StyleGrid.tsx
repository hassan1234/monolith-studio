"use client";

import { useState } from "react";
import Image from "next/image";

export type StyleItem = { src: string; style: string; alt: string };

/**
 * Design styles, shown as a grid rather than a carousel.
 *
 * These photos are portrait (3:4). A single portrait slide has to be capped
 * narrow or it grows taller than the screen, which left most of the row empty
 * on desktop — 560px of image in 1320px of space. Three across fills the row
 * and lets a whole style be read at once, which is the point of the page.
 */
export default function StyleGrid({
  items,
  styles,
}: {
  items: StyleItem[];
  styles: string[];
}) {
  const [active, setActive] = useState(styles[0]);
  const shown = items.filter((i) => i.style === active);

  return (
    <div className="stylegrid">
      <div className="stylegrid__filters" role="tablist" aria-label="Filter by style">
        {styles.map((f) => (
          <button
            key={f}
            type="button"
            className={`stylegrid__filter${active === f ? " is-active" : ""}`}
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            role="tab"
          >
            {f}
          </button>
        ))}
      </div>

      <div className="stylegrid__grid" aria-label={`${active} interiors`}>
        {shown.map((i) => (
          <figure className="stylegrid__item" key={i.src}>
            <Image
              src={i.src}
              alt={i.alt}
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 1040px) 50vw, 33vw"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}
