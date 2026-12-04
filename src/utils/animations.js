// Shared motion presets. Pass `revealProps(shouldReduceMotion)` with one of
// the variants below; visitors who prefer reduced motion start in the
// 'visible' state, so nothing moves for them.

export const revealProps = (shouldReduceMotion, amount = 0.15) => ({
  initial: shouldReduceMotion ? 'visible' : 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount },
});

// Short distances and a soft ease-out keep the reveals understated.
const ease = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

// The section headers' brush stroke, painted left to right as they appear.
export const brushIn = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.9, delay: 0.1, ease: [0.65, 0, 0.35, 1] },
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, delay: 0.15, ease },
  },
};

// お辞儀 (ojigi): a slow, slight bow towards the visitor and back, once.
// Pair with style={{ originY: 1, transformPerspective: 480 }} so the
// portrait tips forward from its base.
export const bow = {
  rotateX: [0, -24, -24, 0],
  y: [0, 3, 3, 0],
  transition: {
    duration: 1.9,
    times: [0, 0.35, 0.62, 1],
    ease: 'easeInOut',
    delay: 0.9,
  },
};

export const staggerChildren = (stagger = 0.08) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger } },
});

// Extra posts revealed by the "show more" button
export const expandVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.3, ease: 'easeIn' },
  },
};
