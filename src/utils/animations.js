import { getScrollPace } from './scrollPace';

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

// Below this scroll pace (see scrollPace.js) a reveal is skipped: the
// content is simply there.
const SKIP_BELOW = 0.15;

// The scroll reveals' 'visible' variants are functions, which Framer Motion
// calls as each reveal starts: the timing follows the scroll pace at that
// moment. In full at a reading pace, down to 30% of the duration when
// scrolling fast, and instant past that.
const paced = (target, { duration, delay = 0, ease: curve = ease }) => {
  const pace = getScrollPace();
  if (pace < SKIP_BELOW) return { ...target, transition: { type: false } };
  return {
    ...target,
    transition: {
      duration: duration * (0.3 + 0.7 * pace),
      // Only when set: a delay here would replace a parent's stagger delay.
      ...(delay && { delay: delay * pace }),
      ease: curve,
    },
  };
};

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: () => paced({ opacity: 1, y: 0 }, { duration: 0.7 }),
};

// The section headers' brush stroke, painted left to right as they appear.
export const brushIn = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: () =>
    paced(
      { clipPath: 'inset(0 0% 0 0)' },
      { duration: 0.9, delay: 0.1, ease: [0.65, 0, 0.35, 1] }
    ),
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

// Children follow one another more closely when scrolling fast, and all at
// once when their reveal is skipped.
export const staggerChildren = (stagger = 0.08) => ({
  hidden: {},
  visible: () => {
    const pace = getScrollPace();
    return {
      transition: {
        staggerChildren: pace < SKIP_BELOW ? 0 : stagger * (0.3 + 0.7 * pace),
      },
    };
  },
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
