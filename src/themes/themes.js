// Design tokens. Colours are exposed to every component as CSS custom
// properties (see GlobalStyles), so switching theme only swaps variables.
//
// The look is editorial: warm paper and ink neutrals, a serif display face,
// hairline borders, and one vermilion accent used sparingly.
const bpSize = {
  mobile: '30em', // 480px
  tablet: '48em', // 768px
  laptop: '64em', // 1024px
};

export const base = {
  fonts: {
    // Source Serif and Inter have no Japanese glyphs, so the browser falls
    // through to Noto Serif JP / Noto Sans JP for Japanese text and keeps the
    // Latin face for Latin text in the same line.
    display:
      "'Source Serif 4', 'Noto Serif JP', Georgia, 'Times New Roman', serif",
    sans: "'Inter', 'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
  },
  bp: {
    mobile: `only screen and (max-width: ${bpSize.mobile})`,
    tablet: `only screen and (max-width: ${bpSize.tablet})`,
    laptop: `only screen and (max-width: ${bpSize.laptop})`,
  },
};

const shared = {
  // The code window and footer stay dark in both themes.
  codeBg: '#141518',
  codeBorder: '#26282e',
};

export const lightTheme = {
  ...shared,
  name: 'light',
  primary: '#c2410c',
  primaryHover: '#9a3412',
  onPrimary: '#ffffff',
  primarySoft: 'rgba(194, 65, 12, 0.08)',
  selection: 'rgba(194, 65, 12, 0.18)',
  // "Ink" is the solid button colour: near-black on paper, paper on night.
  ink: '#16181d',
  inkHover: '#2c2f36',
  onInk: '#ffffff',
  success: '#15803d',
  accent: '#a16207',
  info: '#1d4ed8',
  bg: '#faf9f6',
  bgAlt: '#f3f1ec',
  surface: '#ffffff',
  surfaceOnAlt: '#ffffff',
  surfaceMuted: '#f6f4ef',
  text: '#16181d',
  textBody: '#363a42',
  textSecondary: '#525761',
  textMuted: '#7a7f88',
  border: '#e4e1da',
  borderStrong: '#c8c4bb',
  cardBorder: '#e4e1da',
  tagBg: '#f1efe9',
  navBg: 'rgba(250, 249, 246, 0.85)',
  panelBg: '#16181d',
  footerBg: '#16181d',
  shadow: '0 1px 2px rgba(22, 24, 29, 0.04)',
  shadowHover:
    '0 1px 2px rgba(22, 24, 29, 0.04), 0 16px 32px -16px rgba(22, 24, 29, 0.18)',
  shadowFloat: '0 30px 60px -24px rgba(22, 24, 29, 0.35)',
};

export const darkTheme = {
  ...shared,
  name: 'dark',
  primary: '#f0804f',
  primaryHover: '#f59c76',
  onPrimary: '#16181d',
  primarySoft: 'rgba(240, 128, 79, 0.12)',
  selection: 'rgba(240, 128, 79, 0.28)',
  ink: '#f2f0eb',
  inkHover: '#ffffff',
  onInk: '#16181d',
  success: '#5cc48a',
  accent: '#e0b04a',
  info: '#8aaefc',
  bg: '#111215',
  bgAlt: '#15161a',
  surface: '#1a1b20',
  surfaceOnAlt: '#1c1d23',
  surfaceMuted: '#202128',
  text: '#f2f0eb',
  textBody: '#d6d3cc',
  textSecondary: '#b3b0a9',
  textMuted: '#8a8781',
  border: '#2a2b31',
  borderStrong: '#3d3f47',
  cardBorder: '#2a2b31',
  tagBg: '#202128',
  navBg: 'rgba(17, 18, 21, 0.85)',
  panelBg: '#1c1d23',
  footerBg: '#0b0c0e',
  shadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
  shadowHover:
    '0 1px 2px rgba(0, 0, 0, 0.3), 0 16px 32px -16px rgba(0, 0, 0, 0.6)',
  shadowFloat: '0 30px 60px -24px rgba(0, 0, 0, 0.7)',
};
