import { useEffect } from 'react';

// How far from a button's edge the pull is felt, and how strongly the button
// and its label follow the cursor (share of the distance from the button's
// centre, up to a few pixels).
const RADIUS = 80;
const BUTTON = { follow: 0.15, maxX: 6, maxY: 4 };
const LABEL = { follow: 0.08, maxX: 3, maxY: 2 };
const PROPERTIES = [
  '--magnet-x',
  '--magnet-y',
  '--magnet-label-x',
  '--magnet-label-y',
];

const clamp = (value, limit) => Math.min(Math.max(value, -limit), limit);
const px = value => `${value.toFixed(2)}px`;

// The button's own translate, as currently drawn (mid-transition included),
// so its resting position can be measured while it is pulled.
const currentTranslate = element => {
  const value = getComputedStyle(element).translate;
  if (!value || value === 'none') return [0, 0];
  const [x = 0, y = 0] = value.split(' ').map(parseFloat);
  return [x, y];
};

// Every magnetic button on the page. Only the nearest one within reach of
// the cursor is pulled, so neighbouring buttons never lean into each other.
const magnets = new Set();
let pointer = null;
let frame = 0;

const release = button => {
  if (!button.hasAttribute('data-magnet')) return;
  button.removeAttribute('data-magnet');
  PROPERTIES.forEach(name => button.style.removeProperty(name));
};

const pull = (button, dx, dy) => {
  const offsets = [
    clamp(dx * BUTTON.follow, BUTTON.maxX),
    clamp(dy * BUTTON.follow, BUTTON.maxY),
    clamp(dx * LABEL.follow, LABEL.maxX),
    clamp(dy * LABEL.follow, LABEL.maxY),
  ];
  button.setAttribute('data-magnet', 'pull');
  PROPERTIES.forEach((name, index) =>
    button.style.setProperty(name, px(offsets[index]))
  );
};

const update = () => {
  frame = 0;
  let nearest = null;
  let nearestReach = RADIUS;
  let offset = [0, 0];
  if (pointer) {
    magnets.forEach(button => {
      const rect = button.getBoundingClientRect();
      const [shiftX, shiftY] = currentTranslate(button);
      const dx = pointer.x - (rect.left - shiftX + rect.width / 2);
      const dy = pointer.y - (rect.top - shiftY + rect.height / 2);
      // Distance from the button's edge; 0 anywhere over the button.
      const reach = Math.hypot(
        Math.max(Math.abs(dx) - rect.width / 2, 0),
        Math.max(Math.abs(dy) - rect.height / 2, 0)
      );
      if (reach <= nearestReach) {
        nearest = button;
        nearestReach = reach;
        offset = [dx, dy];
      }
    });
  }
  magnets.forEach(button =>
    button === nearest ? pull(button, ...offset) : release(button)
  );
};

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(update);
};
const handleMove = event => {
  if (event.pointerType === 'touch') return;
  pointer = { x: event.clientX, y: event.clientY };
  schedule();
};
const handleLeave = () => {
  pointer = null;
  schedule();
};

const listen = on => {
  const method = on ? 'addEventListener' : 'removeEventListener';
  window[method]('pointermove', handleMove, { passive: true });
  // The page moves under a still cursor while scrolling.
  window[method]('scroll', schedule, { passive: true });
  window[method]('blur', handleLeave);
  document.documentElement[method]('pointerleave', handleLeave);
};

// Pulls a button towards the cursor once the cursor comes within RADIUS px
// of it, with its first child (the label) leaning a little further, and
// releases it to spring back (CSS, keyed on data-magnet) when the cursor
// moves away. Offsets go into custom properties: --magnet-x and --magnet-y
// for the button, --magnet-label-x and --magnet-label-y for the label.
export const useMagnetic = (ref, { enabled = true }) => {
  useEffect(() => {
    const button = ref.current;
    if (!enabled || !button) return undefined;
    if (magnets.size === 0) listen(true);
    magnets.add(button);
    return () => {
      magnets.delete(button);
      release(button);
      if (magnets.size === 0) {
        listen(false);
        cancelAnimationFrame(frame);
        frame = 0;
        pointer = null;
      }
    };
  }, [ref, enabled]);
};
