import styled from 'styled-components';
import { motion } from 'framer-motion';
import { labelStyles } from '../UI/StyledUI';

// Résumé layout: each role is a row under a hairline, with dates and company
// in a narrow left column and the detail on the right.
export const StyledExperienceList = styled.ol`
  border-bottom: 1px solid var(--border);
`;

export const StyledExperienceItem = styled(motion.li)`
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 3rem;
  padding: 3rem 0;
  border-top: 1px solid var(--border);

  h4 {
    ${labelStyles}
    margin-bottom: 1rem;
  }

  @media ${({ theme }) => theme.bp.laptop} {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 2rem;
  }

  @media ${({ theme }) => theme.bp.tablet} {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 2.5rem 0;
  }
`;

export const StyledExperienceMeta = styled.div`
  position: sticky;
  top: calc(var(--nav-height) + 2rem);
  align-self: start;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;

  @media ${({ theme }) => theme.bp.tablet} {
    position: static;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1rem;
  }
`;

export const StyledPeriod = styled.p`
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 500;

  span {
    white-space: nowrap;
  }
`;

export const StyledCompany = styled.p`
  margin-bottom: 0.5rem;
  color: var(--text);
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;

  @media ${({ theme }) => theme.bp.tablet} {
    margin-bottom: 0;
  }
`;

export const StyledExperienceBody = styled.div`
  h3 {
    margin-bottom: 1rem;
    font-size: clamp(1.5rem, 1.2rem + 1vw, 1.875rem);
  }
`;

export const StyledSummary = styled.p`
  margin-bottom: 2rem;
  color: var(--text-body);
  font-size: 1.0625rem;
  line-height: 1.7;
`;

export const StyledMetrics = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.75rem;
  margin-bottom: 2rem;

  div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    padding: 1rem 1.125rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background-color: var(--card-bg);
  }

  dd {
    margin-bottom: 0.2rem;
    color: var(--text);
    font-family: var(--font-display);
    font-size: 1.625rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.2;
  }

  dt {
    color: var(--text-muted);
    font-size: 0.75rem;
    line-height: 1.4;
  }

  /* On phones each figure becomes a row: value, then its label. */
  @media ${({ theme }) => theme.bp.mobile} {
    grid-template-columns: 1fr;
    gap: 0.5rem;

    div {
      flex-direction: row-reverse;
      align-items: baseline;
      gap: 0.875rem;
      padding: 0.75rem 1rem;
    }

    dd {
      flex-shrink: 0;
      min-width: 4.5rem;
      margin-bottom: 0;
      font-size: 1.375rem;
    }
  }
`;

export const StyledHighlights = styled.ul`
  margin-bottom: 2rem;

  li {
    position: relative;
    padding-left: 1.5rem;
    color: var(--text-body);
    font-size: 0.9875rem;
  }

  li + li {
    margin-top: 0.75rem;
  }

  /* Short accent dash in front of each highlight. */
  li::before {
    content: '';
    position: absolute;
    left: 0;
    top: calc(0.8em - 1px);
    width: 0.625rem;
    height: 2px;
    background-color: var(--primary);
  }
`;
