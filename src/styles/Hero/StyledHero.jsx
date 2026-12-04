import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { asanohaTile } from '../../utils/wagara';

// Asanoha lines take a faint tint of the season: sakura pink, indigo water,
// maple red or winter silver.
const PATTERN_TINTS = {
  light: {
    spring: 'rgba(214, 102, 136, 0.09)',
    summer: 'rgba(22, 94, 131, 0.075)',
    autumn: 'rgba(187, 85, 72, 0.08)',
    winter: 'rgba(71, 98, 130, 0.075)',
  },
  dark: {
    spring: 'rgba(244, 188, 203, 0.065)',
    summer: 'rgba(127, 184, 214, 0.06)',
    autumn: 'rgba(224, 122, 106, 0.065)',
    winter: 'rgba(223, 230, 238, 0.055)',
  },
};

const patternImages = new Map();
const patternImage = (themeName, season) => {
  const tint = PATTERN_TINTS[themeName === 'dark' ? 'dark' : 'light'][season];
  if (!patternImages.has(tint)) {
    patternImages.set(tint, asanohaTile({ color: tint }).image);
  }
  return patternImages.get(tint);
};

const blink = keyframes`
  50% { opacity: 0; }
`;

// A short accent segment travelling down the scroll cue's hairline.
const travel = keyframes`
  0% { transform: translateY(-100%); opacity: 0; }
  30% { opacity: 1; }
  100% { transform: translateY(3.5rem); opacity: 0; }
`;

export const StyledHero = styled.section`
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: calc(var(--nav-height) + 4rem) 0 6rem;
  overflow: hidden;
  background-color: var(--bg);
  transition: background-color 0.3s ease;

  /* Faint asanoha (hemp leaf) pattern that fades out towards the edges. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image: ${({ theme, $season }) =>
      patternImage(theme.name, $season)};
    background-position: center top;
    -webkit-mask-image: radial-gradient(
      ellipse 70% 60% at 60% 40%,
      #000 30%,
      transparent 100%
    );
    mask-image: radial-gradient(
      ellipse 70% 60% at 60% 40%,
      #000 30%,
      transparent 100%
    );
  }

  /* Ambient mode (the visitor is idle): the paper dims a little, under the
     pattern and the seasonal canvas, so they come forward. Slow to dim, quick
     to come back. On paper the dim stays slight enough to keep the accent
     text above 4.5:1. */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -2;
    background-color: ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(40, 32, 20, 0.03)'};
    opacity: ${({ $ambient }) => ($ambient ? 1 : 0)};
    transition: opacity
      ${({ $ambient }) => ($ambient ? '2.5s ease-in-out' : '0.45s ease-out')};
    pointer-events: none;
  }

  /* The bottom padding leaves room for the season bar (StyledSeasonBar)
     under the code window's offset frame. */
  @media ${({ theme }) => theme.bp.tablet} {
    padding: calc(var(--nav-height) + 2.5rem) 0 6rem;
  }
`;

// The seasonal canvas sits over the pattern and behind the content.
export const StyledSeasonCanvas = styled.canvas`
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

export const StyledHeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 5rem;
  align-items: center;

  @media ${({ theme }) => theme.bp.laptop} {
    grid-template-columns: minmax(0, 1fr);
    gap: 3.5rem;
  }
`;

export const StyledHeroText = styled(motion.div)``;

export const StyledHeroTitle = styled.h1`
  margin-bottom: 1.75rem;
`;

// Small-caps eyebrow with a short accent rule in front of it.
export const StyledGreeting = styled.span`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  color: var(--primary);
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 2rem;
    height: 1px;
    background-color: currentColor;
  }
`;

export const StyledName = styled.span`
  display: block;
  margin: 1.25rem 0 1rem;
  color: var(--text);
  font-family: var(--font-display);
  font-size: clamp(3rem, 1.6rem + 5vw, 5.25rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.02;
`;

export const StyledRole = styled.span`
  display: flex;
  align-items: center;
  min-height: 1.4em;
  color: var(--text-secondary);
  font-family: var(--font-sans);
  font-size: clamp(1.25rem, 1rem + 1vw, 1.625rem);
  font-weight: 500;
  letter-spacing: -0.01em;
`;

export const StyledCaret = styled.span`
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-left: 3px;
  background-color: var(--primary);
  animation: ${blink} 1s step-end infinite;
`;

export const StyledHeroDescription = styled.p`
  max-width: 34rem;
  margin-bottom: 2.75rem;
  color: var(--text-body);
  font-size: 1.125rem;
  line-height: 1.7;

  @media ${({ theme }) => theme.bp.laptop} {
    max-width: 40rem;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    font-size: 1.0625rem;
  }
`;

// Key figures row: hairline on top, thin dividers between figures.
export const StyledStats = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  max-width: 34rem;
  margin-bottom: 2.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);

  div {
    display: flex;
    flex-direction: column-reverse;
    padding: 0 2.25rem;
    border-left: 1px solid var(--border);
  }

  div:first-child {
    padding-left: 0;
    border-left: none;
  }

  dd {
    color: var(--text);
    font-family: var(--font-display);
    font-size: 2.25rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.15;
    /* Keeps figures such as "8年以上" on one line. */
    white-space: nowrap;
  }

  dt {
    margin-top: 0.35rem;
    color: var(--text-muted);
    font-size: 0.8125rem;
    font-weight: 500;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    div {
      padding: 0 0.875rem;
    }

    dd {
      font-size: 1.5rem;
    }

    dt {
      font-size: 0.75rem;
    }
  }

  @media (max-width: 22.4375em) {
    div {
      padding: 0 0.625rem;
    }

    dd {
      font-size: 1.25rem;
    }
  }
`;

export const StyledActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  @media ${({ theme }) => theme.bp.mobile} {
    flex-direction: column;
  }
`;

// An offset hairline frame sits behind the code window.
export const StyledHeroVisual = styled(motion.div)`
  position: relative;
  isolation: isolate;

  &::before {
    content: '';
    position: absolute;
    inset: 1.5rem -1.5rem -1.5rem 1.5rem;
    z-index: -1;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
  }

  @media ${({ theme }) => theme.bp.mobile} {
    &::before {
      inset: 0.75rem -0.75rem -0.75rem 0.75rem;
    }
  }
`;

// 縦書き: the name set vertically in the gutter beside the code window, with
// a short vermilion rule above it, like an inscription beside a painting.
export const StyledTategaki = styled.span`
  position: absolute;
  top: 0.25rem;
  left: -3.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  writing-mode: vertical-rl;
  color: var(--text-secondary);
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.45em;
  white-space: nowrap;

  &::before {
    content: '';
    width: 1px;
    height: 2.25rem;
    background-color: var(--primary);
  }

  /* One column on smaller screens leaves no gutter for it. */
  @media ${({ theme }) => theme.bp.laptop} {
    display: none;
  }
`;

// Holds the code window as it turns towards the cursor (useTilt sets
// data-tilt and the angles). It sits inside StyledHeroVisual, so the tilt and
// the slide-in never share a transform, and the offset frame stays flat.
export const StyledTilt = styled.div`
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);

  &[data-tilt] {
    transform: perspective(70rem) rotateX(var(--tilt-x, 0deg))
      rotateY(var(--tilt-y, 0deg));
  }
`;

export const StyledCodeWindow = styled.div`
  overflow: hidden;
  border: 1px solid var(--code-border);
  border-radius: var(--radius);
  background-color: var(--code-bg);
  box-shadow: var(--shadow-float);
  font-family: var(--font-mono);
`;

export const StyledCodeHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.8rem 1.1rem;
  border-bottom: 1px solid var(--code-border);

  span {
    color: #8b8e96;
    font-size: 0.8125rem;
  }
`;

export const StyledCodeDots = styled.div`
  display: flex;
  gap: 0.45rem;

  i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #33363d;
  }
`;

export const StyledCode = styled.pre`
  margin: 0;
  padding: 1.5rem 1.6rem 1.75rem;
  overflow-x: auto;
  color: #e6e4df;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.75;

  /* The browser gives <code> its own default monospace (MS Gothic for
     Japanese pages), so pass the site's mono face down to it. */
  code {
    font-family: inherit;
  }

  .kw {
    color: #f29a72;
  }
  .fn {
    color: #a9c4f5;
  }
  .self {
    color: #d8bd8f;
  }
  .str {
    color: #a3d4ac;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    padding: 1.1rem;
    font-size: 0.75rem;
  }

  /* Smaller phones: the longest line (41 characters) still fits unscrolled. */
  @media (max-width: 23.375em) {
    font-size: 0.6875rem;
  }

  @media (max-width: 22.4375em) {
    padding: 1rem 0.875rem;
    font-size: 0.625rem;
  }
`;

export const StyledScrollIndicator = styled.a`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  display: block;
  padding: 0.25rem 0.75rem;
  opacity: ${({ $hidden }) => ($hidden ? 0 : 1)};
  pointer-events: ${({ $hidden }) => ($hidden ? 'none' : 'auto')};
  transform: translateX(-50%);
  transition: opacity 0.3s ease;

  span {
    position: relative;
    display: block;
    width: 1px;
    height: 3.5rem;
    overflow: hidden;
    background-color: var(--border-strong);
  }

  span::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 1px;
    height: 1.25rem;
    background-color: var(--primary);
    animation: ${travel} 2.2s var(--ease) infinite;
  }

  @media (max-height: 640px), (max-width: 22.4375em) {
    display: none;
  }
`;

// "Winter in Tokyo" with a pause button for the seasonal animation, on the
// same line as the scroll cue and aligned with the content's left edge.
export const StyledSeasonBar = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 2rem;
  pointer-events: none;
`;

export const StyledSeasonNote = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  color: var(--text-muted);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1;
  text-transform: uppercase;
  pointer-events: auto;

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    border: 1px solid var(--border-strong);
    border-radius: 50%;
    color: var(--text-secondary);
    transition: border-color 0.2s ease, color 0.2s ease;
  }

  button:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  svg {
    width: 0.5625rem;
    height: 0.5625rem;
  }
`;
