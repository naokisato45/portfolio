import styled from 'styled-components';
import { motion } from 'framer-motion';
import { cardStyles, hoverLift } from '../UI/StyledUI';

export const StyledRecommendationGrid = styled(motion.ul)`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;

  @media ${({ theme }) => theme.bp.laptop} {
    grid-template-columns: 1fr;
    max-width: 760px;
  }
`;

export const StyledRecommendationCard = styled(motion.li)`
  ${cardStyles}
  ${hoverLift()}
  display: flex;
  flex-direction: column;
  padding: 2.25rem;

  @media ${({ theme }) => theme.bp.mobile} {
    padding: 1.5rem;
  }
`;

export const StyledRecommendationTop = styled.div`
  display: flex;
  margin-bottom: 1.25rem;

  > svg {
    width: 1.5rem;
    height: 1.5rem;
    color: var(--primary);
  }
`;

export const StyledRecommendationQuote = styled.blockquote`
  flex: 1;
  margin-bottom: 2rem;

  p {
    color: var(--text);
    font-family: var(--font-display);
    font-size: 1.125rem;
    line-height: 1.7;
    font-style: ${({ lang }) => (lang === 'ja' ? 'normal' : 'italic')};
  }
`;

export const StyledRecommendationAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
`;

export const StyledRecommendationAvatar = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.75rem;
  height: 2.75rem;
  overflow: hidden;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  background-color: var(--surface-muted);
  color: var(--text);
  font-size: 0.875rem;
  font-weight: 600;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const StyledRecommendationCredentials = styled.div`
  flex: 1;
  min-width: 0;

  h4 {
    font-size: 0.9375rem;
  }

  span {
    display: block;
    color: var(--text-muted);
    font-size: 0.8125rem;
  }
`;

export const StyledProfileLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  transition: border-color 0.2s ease, color 0.2s ease;

  svg {
    width: 1rem;
    height: 1rem;
  }

  &:hover {
    border-color: var(--primary);
    color: var(--primary);
  }
`;
