import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';
import { brushStrokeMask } from '../../utils/brush';

// Shared layout and component primitives used by every section.

export const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;

  @media ${({ theme }) => theme.bp.tablet} {
    padding: 0 1.5rem;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    padding: 0 1.25rem;
  }
`;

export const Section = styled.section`
  padding: 7rem 0;
  border-top: 1px solid var(--border);
  background-color: ${({ $alt }) => ($alt ? 'var(--bg-alt)' : 'var(--bg)')};
  /* Cards on this section pick the surface that contrasts with it. */
  --card-bg: ${({ $alt }) =>
    $alt ? 'var(--surface-on-alt)' : 'var(--surface)'};
  transition: background-color 0.3s ease;

  @media ${({ theme }) => theme.bp.tablet} {
    padding: 4.5rem 0;
  }
`;

// Small uppercase label with a hairline running to the right, used for
// sub-headings inside a section ("Key Strengths", "Highlights", ...).
export const labelStyles = css`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--text-muted);
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1.4;
  text-transform: uppercase;

  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background-color: var(--border);
  }
`;

export const StyledSectionHeader = styled(motion.header)`
  max-width: 720px;
  margin-bottom: 4rem;

  h2 {
    font-size: clamp(2.125rem, 1.5rem + 2vw, 3rem);
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }

  p {
    margin-top: 1rem;
    color: var(--text-secondary);
    font-size: 1.125rem;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    margin-bottom: 2.75rem;
  }
`;

// Vermilion sumi brush stroke above every section title. The SVG is a mask,
// so the stroke takes the accent colour of the current theme.
export const StyledBrushStroke = styled(motion.span)`
  display: block;
  width: 5.5rem;
  height: 0.875rem;
  margin-bottom: 1.25rem;
  background-color: var(--primary);
  -webkit-mask: ${brushStrokeMask} no-repeat center / 100% 100%;
  mask: ${brushStrokeMask} no-repeat center / 100% 100%;
`;

// Flat, hairline-bordered cards. The hover lift uses the standalone
// `translate` property so it composes with the transform framer-motion writes
// inline for scroll reveals.
export const cardStyles = css`
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  transition: translate 0.3s var(--ease), box-shadow 0.3s var(--ease),
    border-color 0.3s var(--ease), background-color 0.3s ease;
`;

export const hoverLift = (distance = '3px') => css`
  &:hover {
    translate: 0 -${distance};
    border-color: var(--border-strong);
    box-shadow: var(--shadow-hover);
  }
`;

const buttonTransition =
  'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease';

const buttonVariants = {
  // Solid ink: near-black on paper, paper-white on the dark theme.
  primary: css`
    background-color: var(--ink);
    border-color: var(--ink);
    color: var(--on-ink);

    &:hover {
      background-color: var(--ink-hover);
      border-color: var(--ink-hover);
      color: var(--on-ink);
    }
  `,
  secondary: css`
    background-color: transparent;
    border-color: var(--border-strong);
    color: var(--text);

    &:hover {
      background-color: var(--surface-muted);
      border-color: var(--text);
      color: var(--text);
    }
  `,
  // Compact ghost button for cards; picks up the accent on hover.
  outline: css`
    padding: 0.5rem 0.9rem;
    background-color: transparent;
    border-color: var(--border-strong);
    color: var(--text);
    font-size: 0.8125rem;

    &:hover {
      border-color: var(--primary);
      color: var(--primary);
    }
  `,
};

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.8rem 1.4rem;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.005em;
  line-height: 1.4;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: ${buttonTransition};

  svg {
    width: 0.9em;
    height: 0.9em;
    flex-shrink: 0;
  }

  ${({ $variant = 'primary' }) => buttonVariants[$variant]}
`;

// Springs back past its resting place and settles, once released.
const magnetRelease = '0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
const magnetFollow = '0.25s cubic-bezier(0.22, 1, 0.36, 1)';

// A Button that useMagnetic pulls towards the cursor, its label (the one
// child span) a little further. See MagneticButton.
export const StyledMagneticButton = styled(Button)`
  translate: var(--magnet-x, 0px) var(--magnet-y, 0px);
  transition: translate ${magnetRelease}, ${buttonTransition};

  > span {
    display: inline-flex;
    align-items: center;
    gap: inherit;
    translate: var(--magnet-label-x, 0px) var(--magnet-label-y, 0px);
    transition: translate ${magnetRelease};
  }

  &[data-magnet] {
    transition: translate ${magnetFollow}, ${buttonTransition};
  }

  &[data-magnet] > span {
    transition: translate ${magnetFollow};
  }
`;

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

export const Tag = styled.li`
  display: inline-flex;
  align-items: center;
  padding: 0.3rem 0.6rem;
  border-radius: 0.25rem;
  background-color: var(--tag-bg);
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.71875rem;
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
`;

const badgeTones = {
  primary: 'var(--primary)',
  success: 'var(--success)',
  accent: 'var(--accent)',
  info: 'var(--info)',
  neutral: 'var(--text-secondary)',
};

// Tinted pill with a status dot, in the colour of its tone.
export const Badge = styled.span`
  --tone: ${({ $tone = 'primary' }) => badgeTones[$tone]};
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.3rem 0.7rem;
  border: 1px solid color-mix(in srgb, var(--tone) 22%, transparent);
  border-radius: 999px;
  background-color: color-mix(in srgb, var(--tone) 9%, transparent);
  color: var(--tone);
  font-size: 0.71875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.3;
  white-space: nowrap;

  &::before {
    content: '';
    width: 0.375rem;
    height: 0.375rem;
    border-radius: 50%;
    background-color: currentColor;
  }
`;

export const IconBox = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--surface-muted);
  color: var(--primary);

  svg {
    width: 1.125rem;
    height: 1.125rem;
  }
`;

// Hidden above the viewport until it receives keyboard focus.
export const StyledSkipLink = styled.a`
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 1100;
  padding: 0.65rem 1rem;
  border-radius: var(--radius-sm);
  background-color: var(--ink);
  color: var(--on-ink);
  font-size: 0.875rem;
  font-weight: 600;
  transform: translateY(calc(-100% - 1rem));
  transition: transform 0.2s var(--ease);

  &:focus,
  &:hover {
    color: var(--on-ink);
  }

  &:focus {
    transform: translateY(0);
  }
`;

export const StyledBackToTop = styled.button`
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--surface);
  box-shadow: var(--shadow-hover);
  color: var(--text);
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  translate: 0 ${({ $visible }) => ($visible ? '0' : '0.75rem')};
  /* Hidden also takes it out of the tab order. */
  visibility: ${({ $visible }) => ($visible ? 'visible' : 'hidden')};
  transition: opacity 0.25s ease, translate 0.25s var(--ease), visibility 0.25s,
    border-color 0.2s ease, color 0.2s ease;

  svg {
    width: 0.875rem;
    height: 0.875rem;
  }

  &:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  @media ${({ theme }) => theme.bp.mobile} {
    right: 1rem;
    bottom: 1rem;
  }

  @media print {
    display: none;
  }
`;
