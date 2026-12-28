/**
 * What each shared photo shows, for screen readers and image search.
 * Used where one photo appears on several pages. Describe the picture itself.
 */
const ALTS: Record<string, string> = {
  "build-modern-kitchen": "Light oak kitchen with a veined stone waterfall island, open shelving, a plaster range hood and wood floors",
  "buildtype-kitchen-1": "White kitchen remodel with a marble-topped island, brass hardware and a farmhouse sink beneath the window",
  "buildtype-kitchen-2": "Light oak and cream kitchen remodel with a marble waterfall island and counter stools under a skylight",
  "buildtype-kitchen-3": "Walnut kitchen island with a built-in upholstered dining booth and a round walnut table",
  "buildtype-bathroom-1": "Bathroom remodel with a floating double vanity, glass walk-in shower and a freestanding tub by the window",
  "buildtype-bathroom-2": "Stone-tiled bathroom with a walk-in shower behind a glass screen and a fluted white double vanity with twin mirrors",
  "buildtype-bathroom-3": "Double vanity with vessel basins on a concrete counter, round black-framed mirrors and pendant lights",
  "buildtype-basement-1": "Finished basement bar with a microcement counter, travertine wall, lit floating shelves and wine fridges",
  "buildtype-basement-2": "Basement home theater with dark paneled walls, reclining seats, carpeted steps and a raised bar behind",
  "buildtype-living-1": "Living room with a curved plaster feature wall, a linear gas fireplace, a travertine bench and recessed oak shelves",
  "buildtype-living-2": "Living room with a built-in media wall, floating shelves, a long floating cabinet and soft cove lighting",
  "custom-home-1": "Modern custom home exterior with dark vertical cladding, a wood front door, large windows and birch trees",
  "custom-home-2": "Double-height living room in a custom home with an open staircase, mezzanine and kitchen beyond",
  "design-living-modern": "Modern living room with a cream sofa, travertine coffee table, abstract painting and built-in oak shelves",
  "style-japandi-interior": "Calm living room with a low wood coffee table, linen floor sofa, paper-screen windows and a branch in a stone pot",
  "exterior-1": "Patio design with cream outdoor sofas, terracotta tables, potted citrus trees and a striped rug",
  "exterior-2": "Courtyard patio with a round stone dining table, olive trees in clay pots and an outdoor sofa under a pergola",
  "home-build": "Dark kitchen remodel with walnut shelving, a marble waterfall island, glass pendants and velvet counter stools",
  "home-surfaces": "Hand-applied mineral plaster wall and microcement bench with a clay pot in warm sunlight",
  "journey-render": "3D rendering of a living room with a cream sectional, two boucle chairs, layered pendants and built-in shelves",
  "journey-plan": "Architectural floor plan on a drafting table showing furniture layout and room flow",
  "journey-moodboard": "Interior design mood board with a cream sofa, armchair, oak table, rattan pendant, wood and stone samples",
  "surfaces-1": "Close-up of a warm beige microcement wall showing hand-troweled movement",
  "fin-microcement-1": "Grey microcement bathroom with seamless walls and floor, a walk-in shower and an oak vanity",
  "fin-microcement-2": "Close-up of a seamless grey microcement floor meeting a microcement wall",
  "fin-limewash-1": "Bedroom with soft white limewash walls, linen bedding and a woven rug",
  "fin-limewash-2": "Close-up of a cream limewash wall with cloudy, layered brushwork",
  "fin-tadelakt-1": "Tadelakt bathroom with a curved walk-in shower, seamless vanity and a lit arched mirror",
  "fin-tadelakt-2": "Close-up of polished taupe tadelakt with a soft sheen",
  "fin-lime-1": "Entry with a warm lime plaster wall, a rustic wood bench, clay jugs and a stone floor",
  "fin-lime-2": "Close-up of a sand-colored lime plaster wall with fine trowel marks",
  "fin-vanishing-1": "Hallway with polished grey plaster walls, a curved wall, dark wood floor and a slim console table",
  "fin-vanishing-2": "Close-up of a polished plaster wall reflecting window light",
  "fin-pigment-1": "Room with a deep terracotta pigmented plaster wall, a woven leather chair and a concrete floor",
  "fin-pigment-2": "Close-up of ochre pigmented plaster with visible trowel texture",
};

export function altFor(src: string, fallback: string): string {
  const name = src.split("/").pop()?.replace(/\.\w+$/, "") ?? "";
  return ALTS[name] ?? fallback;
}
