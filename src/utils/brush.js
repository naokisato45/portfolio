// A sumi brush stroke (筆) for the accent above each section title, built
// once as an SVG mask image. Five tapered "bristle" strands overlap into one
// solid stroke at the head, where the brush lands, and part at the tail,
// where the brush runs dry. A seeded random jitter roughens the edges, so the
// stroke is identical on every load.

const VIEW_WIDTH = 120;
const VIEW_HEIGHT = 20;
const POINTS_PER_EDGE = 26;

// Bristle strands: start and end x, centre y at the start and end, half
// thickness at the head, and how late the strand tapers (higher is later).
const STRANDS = [
  { x0: 3, x1: 100, y0: 5.4, y1: 4.6, thickness: 2.3, taper: 2.1 },
  { x0: 2, x1: 117, y0: 8.1, y1: 8.0, thickness: 2.7, taper: 1.6 },
  { x0: 2.5, x1: 109, y0: 10.9, y1: 11.5, thickness: 2.7, taper: 1.8 },
  { x0: 4, x1: 96, y0: 13.6, y1: 14.4, thickness: 2.3, taper: 2.0 },
  { x0: 7, x1: 74, y0: 15.7, y1: 16.6, thickness: 1.5, taper: 1.8 },
];

// The slanted blob where the brush first touches the paper. It runs in the
// same (clockwise) direction as the strands, so overlaps add up rather than
// cancel under the non-zero fill rule.
const HEAD =
  'M7 2.6C10.5 2.4 15.8 3.4 16.2 9.6 16.4 14.8 13.4 16.9 8.2 17.2 3.8 17.4 1.3 15.6 1.6 12.2 1.9 8.4 3.4 2.8 7 2.6Z';

// mulberry32: a tiny seeded pseudo-random generator.
const seededRandom = initialSeed => {
  let seed = initialSeed;
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const round = value => Math.round(value * 10) / 10;

const strandPath = (strand, random) => {
  const top = [];
  const bottom = [];
  for (let i = 0; i <= POINTS_PER_EDGE; i += 1) {
    const u = i / POINTS_PER_EDGE;
    const x = strand.x0 + (strand.x1 - strand.x0) * u;
    // A slight upward bow, as a hand-drawn line has.
    const centre =
      strand.y0 + (strand.y1 - strand.y0) * u - 0.6 * Math.sin(Math.PI * u);
    const head = u < 0.05 ? Math.sqrt(u / 0.05) : 1;
    const half = Math.max(0, strand.thickness * (1 - u ** strand.taper) * head);
    const jitter = () => (random() - 0.5) * 0.35 * (half > 0.3 ? 1 : 0);
    top.push([x, centre - half + jitter()]);
    bottom.push([x, centre + half + jitter()]);
  }
  const outline = [...top, ...bottom.reverse()];
  return `M${outline.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')}Z`;
};

const buildBrushPath = () => {
  const random = seededRandom(11);
  return [...STRANDS.map(strand => strandPath(strand, random)), HEAD].join('');
};

const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}'><path d='${buildBrushPath()}'/></svg>`;

// Use as a mask-image; the element's background colour becomes the ink.
export const brushStrokeMask = `url("data:image/svg+xml,${encodeURIComponent(
  svg
)}")`;
