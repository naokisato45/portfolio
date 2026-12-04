import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StyledContactGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 4rem;
  align-items: start;

  @media ${({ theme }) => theme.bp.laptop} {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

// Contact channels as rows divided by hairlines.
export const StyledContactList = styled(motion.ul)`
  border-top: 1px solid var(--border);

  li {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding: 1.5rem 0;
    border-bottom: 1px solid var(--border);
  }

  li > div {
    flex: 1;
    min-width: 0;
  }

  h3 {
    margin-bottom: 0.2rem;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  a,
  p {
    color: var(--text);
    font-size: 1.0625rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  a:hover {
    color: var(--primary);
  }

  /* The local time keeps its digits from shifting as it ticks. */
  time {
    font-variant-numeric: tabular-nums;
  }
`;

export const StyledCopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
  height: 2.25rem;
  padding: 0 0.75rem;
  border: 1px solid
    ${({ $copied }) => ($copied ? 'var(--success)' : 'var(--border)')};
  border-radius: var(--radius-sm);
  color: ${({ $copied }) =>
    $copied ? 'var(--success)' : 'var(--text-secondary)'};
  font-size: 0.8125rem;
  font-weight: 500;
  transition: border-color 0.2s ease, color 0.2s ease;

  svg {
    width: 0.8rem;
    height: 0.8rem;
  }

  &:hover {
    border-color: ${({ $copied }) =>
      $copied ? 'var(--success)' : 'var(--primary)'};
    color: ${({ $copied }) => ($copied ? 'var(--success)' : 'var(--primary)')};
  }

  /* Icon only on phones, so the address keeps its width. */
  @media ${({ theme }) => theme.bp.mobile} {
    width: 2.25rem;
    padding: 0;
    justify-content: center;

    span {
      display: none;
    }
  }
`;

export const StyledContactIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--card-bg);
  color: var(--primary);

  svg {
    width: 1rem;
    height: 1rem;
  }
`;

// Dark call-to-action panel. It re-points the colour variables, so the shared
// Button variants render as an accent button and a light outline inside it.
export const StyledContactCta = styled(motion.div)`
  --text: #f2f0eb;
  --border-strong: rgba(242, 240, 235, 0.28);
  --surface-muted: rgba(242, 240, 235, 0.08);
  --ink: var(--primary);
  --ink-hover: var(--primary-hover);
  --on-ink: var(--on-primary);
  padding: 3rem;
  border: 1px solid var(--card-border);
  border-radius: var(--radius);
  background-color: var(--panel-bg);

  h3 {
    margin-bottom: 1rem;
    color: #f2f0eb;
    font-size: clamp(1.625rem, 1.3rem + 1vw, 2.125rem);
  }

  > p {
    margin-bottom: 2.25rem;
    color: rgba(242, 240, 235, 0.72);
    font-size: 1.0625rem;
    line-height: 1.7;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    padding: 2rem 1.5rem;
  }
`;

// Portrait, name and title above the panel heading, like a signature.
export const StyledCtaPerson = styled.div`
  display: flex;
  align-items: center;
  gap: 0.875rem;
  margin-bottom: 1.75rem;
  padding-bottom: 1.75rem;
  border-bottom: 1px solid rgba(242, 240, 235, 0.12);

  div {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    min-width: 0;
  }

  strong {
    color: #f2f0eb;
    font-family: var(--font-display);
    font-size: 1.0625rem;
    font-weight: 600;
  }

  span {
    color: rgba(242, 240, 235, 0.6);
    font-size: 0.8125rem;
  }
`;

export const StyledBowingAvatar = styled(motion.img)`
  flex-shrink: 0;
  width: 3.5rem;
  height: 3.5rem;
  border: 2px solid rgba(242, 240, 235, 0.18);
  border-radius: 50%;
  object-fit: cover;
`;

export const StyledCtaActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  @media ${({ theme }) => theme.bp.mobile} {
    flex-direction: column;
  }
`;
