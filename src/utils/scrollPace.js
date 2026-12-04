// How fast the page is scrolling, for the scroll reveals in animations.js:
// they play in full at a reading pace, hurry as the visitor speeds up, and
// are skipped when the visitor flings through the page.

// Scroll speeds in px/s: at or below SLOW reveals play in full; at or above
// FAST they are skipped.
const SLOW = 1200;
const FAST = 4000;

let velocity = 0;
let lastY = 0;
let lastTime = 0;

const handleScroll = () => {
  const now = performance.now();
  const y = window.scrollY;
  const elapsed = now - lastTime;
  if (elapsed > 0) {
    const speed = (Math.abs(y - lastY) / elapsed) * 1000;
    // Smoothed over the last ~80ms; after a pause, start again from scratch.
    const weight = elapsed > 200 ? 1 : 1 - Math.exp(-elapsed / 80);
    velocity += (speed - velocity) * weight;
  }
  lastY = y;
  lastTime = now;
};

if (typeof window !== 'undefined') {
  lastY = window.scrollY;
  lastTime = performance.now();
  window.addEventListener('scroll', handleScroll, { passive: true });
}

// 1 at a reading pace, easing down to 0 at a fling. The estimate fades soon
// after scrolling stops, so anything revealed once the page settles (or
// without scrolling at all) plays in full.
export const getScrollPace = () => {
  const quiet = performance.now() - lastTime;
  const current =
    quiet > 80 ? velocity * Math.exp(-(quiet - 80) / 120) : velocity;
  const t = Math.min(Math.max((current - SLOW) / (FAST - SLOW), 0), 1);
  return 1 - t * t * (3 - 2 * t);
};
