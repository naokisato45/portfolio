import styled from 'styled-components';
import { motion } from 'framer-motion';
import { cardStyles, hoverLift, labelStyles } from '../UI/StyledUI';

export const StyledAboutGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 5rem;
  align-items: start;

  @media ${({ theme }) => theme.bp.laptop} {
    grid-template-columns: 1fr;
    gap: 3.5rem;
  }
`;

// The first paragraph reads as a serif lead-in; the second as body copy.
export const StyledIntro = styled(motion.div)`
  margin-bottom: 4rem;

  p {
    color: var(--text-body);
    font-size: 1.0625rem;
    line-height: 1.75;
  }

  p:first-child {
    color: var(--text);
    font-family: var(--font-display);
    font-size: clamp(1.25rem, 1.05rem + 0.6vw, 1.5rem);
    line-height: 1.55;
    letter-spacing: -0.01em;
  }

  p + p {
    margin-top: 1.25rem;
  }
`;

export const StyledSubheading = styled.h3`
  ${labelStyles}
  margin-bottom: 1.75rem;
`;

export const StyledHighlights = styled(motion.ul)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
  margin-bottom: 4rem;
`;

export const StyledHighlight = styled(motion.li)`
  ${cardStyles}
  ${hoverLift()}
  padding: 1.75rem;

  svg {
    width: 1.375rem;
    height: 1.375rem;
    margin-bottom: 1.25rem;
    color: var(--primary);
  }

  h4 {
    margin-bottom: 0.5rem;
    font-size: 1.0625rem;
  }

  p {
    font-size: 0.9375rem;
    line-height: 1.65;
  }
`;

export const StyledTimeline = styled.ol`
  position: relative;
`;

export const StyledTimelineItem = styled(motion.li)`
  position: relative;
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 1.5rem;
  padding-bottom: 2.25rem;

  /* Vertical rail from this entry's marker to the next one. The marker is
     centred in the column gap: 120px date column + 12px (half the gap). */
  &::before {
    content: '';
    position: absolute;
    left: 132px;
    top: 14px;
    bottom: -8px;
    width: 1px;
    background-color: var(--border-strong);
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:last-child::before {
    display: none;
  }

  h4 {
    margin-bottom: 0.35rem;
    font-size: 1.0625rem;
  }

  p {
    font-size: 0.9375rem;
  }

  @media ${({ theme }) => theme.bp.tablet} {
    grid-template-columns: 1fr;
    gap: 0.35rem;

    &::before {
      display: none;
    }
  }
`;

export const StyledTimelineDate = styled.span`
  position: relative;
  padding-top: 0.15rem;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 500;

  /* Hollow marker on the rail. */
  &::after {
    content: '';
    position: absolute;
    right: -17px;
    top: 7px;
    width: 9px;
    height: 9px;
    border: 2px solid var(--primary);
    border-radius: 50%;
    background-color: var(--bg-alt);
  }

  @media ${({ theme }) => theme.bp.tablet} {
    padding-top: 0;
    color: var(--primary);

    &::after {
      display: none;
    }
  }
`;

export const StyledAside = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  @media ${({ theme }) => theme.bp.laptop} {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    align-items: start;
  }
`;

// The profile card and the business card share one grid cell, back to back;
// the cell takes the taller face's height, so both faces match.
export const StyledProfileScene = styled(motion.div)`
  position: relative;
  perspective: 1600px;
`;

export const StyledFlipper = styled.div`
  display: grid;
  transform-style: preserve-3d;
  transform: rotateY(${({ $flipped }) => ($flipped ? 180 : 0)}deg);
  transition: transform 0.8s var(--ease);

  > * {
    grid-area: 1 / 1;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
  }

  > :last-child {
    transform: rotateY(180deg);
  }
`;

// "名刺" toggle in the top corner. It stays put while the card turns.
export const StyledFlipButton = styled.button`
  position: absolute;
  top: 0.875rem;
  right: 0.875rem;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 2rem;
  padding: 0 0.75rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--card-bg);
  color: var(--text-secondary);
  font-family: var(--font-display);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  transition: border-color 0.2s ease, color 0.2s ease,
    background-color 0.2s ease;

  svg {
    width: 0.6875rem;
    height: 0.6875rem;
    transition: rotate 0.6s var(--ease);
  }

  &:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  &[aria-pressed='true'] {
    border-color: var(--primary);
    background-color: var(--primary);
    color: var(--on-primary);
  }

  &[aria-pressed='true'] svg {
    rotate: 180deg;
  }
`;

export const StyledProfileCard = styled.div`
  ${cardStyles}
  padding: 2.25rem 2rem 2rem;
  text-align: center;

  h3 {
    margin-bottom: 0.35rem;
    font-size: 1.625rem;
  }

  > p {
    font-size: 0.9375rem;
  }
`;

// Photo inside a thin double ring.
export const StyledAvatar = styled.div`
  width: 128px;
  height: 128px;
  margin: 0 auto 1.5rem;
  padding: 5px;
  border: 1px solid var(--border-strong);
  border-radius: 50%;

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    /* The avatar file is a square crop around the face, so centre it. */
    object-fit: cover;
    object-position: center;
  }
`;

export const StyledProfileStats = styled.dl`
  display: grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  margin: 1.75rem 0;
  padding: 1.25rem 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);

  div {
    display: flex;
    flex-direction: column-reverse;
    align-items: center;
  }

  div + div {
    border-left: 1px solid var(--border);
  }

  dd {
    color: var(--text);
    font-family: var(--font-display);
    font-size: 1.375rem;
    font-weight: 600;
    line-height: 1.3;
  }

  dt {
    color: var(--text-muted);
    font-size: 0.75rem;
  }
`;

export const StyledTechCard = styled(motion.div)`
  ${cardStyles}
  padding: 1.75rem;

  h4 {
    ${labelStyles}
  }
`;

export const StyledTechIcons = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(2.75rem, 1fr));
  gap: 0.5rem;
  margin-top: 1.25rem;
`;

// Logos sit in monochrome and take their brand colour on hover.
export const StyledTechIcon = styled.li`
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  transition: color 0.2s ease, border-color 0.2s ease;

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }

  &:hover {
    border-color: var(--border-strong);
    color: ${({ theme, $color, $darkColor }) =>
      theme.name === 'dark' && $darkColor ? $darkColor : $color};
  }
`;

// The business card face: a thin inner frame like a printed card, with the
// text set in vertical columns.
export const StyledMeishi = styled.div`
  ${cardStyles}
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 4rem 2.25rem 4.5rem;

  &::after {
    content: '';
    position: absolute;
    inset: 0.625rem;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) - 0.25rem);
    pointer-events: none;
  }
`;

// In vertical-rl, the flex column axis runs right to left: company and title
// on the right, the name in the middle, address and email on the left.
export const StyledMeishiColumns = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 18rem;
  writing-mode: vertical-rl;

  p {
    color: var(--text-secondary);
    font-size: 0.8125rem;
    letter-spacing: 0.12em;
    line-height: 1.9;
  }

  /* Company, then title. */
  > div:first-child p:first-child {
    color: var(--text);
    font-weight: 600;
  }

  /* The name, large and centred top to bottom. */
  > p {
    align-self: center;
    color: var(--text);
    font-family: var(--font-display);
    font-size: 1.875rem;
    font-weight: 600;
    letter-spacing: 0.32em;
    line-height: 1.2;
  }

  /* Address and email sit lower, as small print. */
  > div:last-child {
    align-self: flex-end;
  }

  > div:last-child p {
    font-size: 0.75rem;
  }

  > div:last-child p:last-child {
    font-family: var(--font-mono);
    letter-spacing: 0.02em;
  }
`;

export const StyledMeishiMark = styled.div`
  position: absolute;
  left: 2.25rem;
  bottom: 1.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text);

  svg {
    width: 1.375rem;
    height: 1.375rem;
  }

  span {
    color: var(--text-muted);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
`;
