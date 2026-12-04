import styled from 'styled-components';
import { motion } from 'framer-motion';
import { cardStyles, hoverLift } from '../UI/StyledUI';

export const StyledProjectGrid = styled(motion.ul)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr));
  gap: 1.5rem;
`;

export const StyledProjectCard = styled(motion.li)`
  ${cardStyles}
  ${hoverLift()}
  display: flex;
  flex-direction: column;
  overflow: hidden;

  &:hover img {
    transform: scale(1.025);
  }
`;

export const StyledProjectMedia = styled.a`
  display: block;
  aspect-ratio: 5 / 3;
  overflow: hidden;
  border-bottom: 1px solid var(--border);
  background-color: var(--surface-muted);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.6s var(--ease);
  }
`;

export const StyledProjectBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.5rem 1.75rem 1.75rem;

  h3 {
    margin: 1.25rem 0 0.6rem;
    font-size: 1.5rem;
  }

  > p {
    margin-bottom: 1.5rem;
    font-size: 0.9375rem;
    line-height: 1.65;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    padding: 1.25rem 1.25rem 1.5rem;
  }
`;

export const StyledProjectTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

export const StyledProjectActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 1.5rem;
`;

export const StyledAdditionalCard = styled(motion.div)`
  ${cardStyles}
  margin-top: 1.5rem;
  padding: 2.25rem;

  h3 {
    margin: 1.25rem 0 0.5rem;
    font-size: 1.75rem;
  }

  > p {
    margin-bottom: 2rem;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    padding: 1.5rem;
  }
`;

// Two columns of entries, each sitting under a hairline.
export const StyledAdditionalList = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 3rem;
  margin-bottom: 2rem;

  li {
    padding: 1.25rem 0;
    border-top: 1px solid var(--border);
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text);
    font-weight: 600;

    svg {
      width: 0.7rem;
      height: 0.7rem;
      color: var(--text-muted);
      transition: color 0.2s ease, translate 0.2s ease;
    }

    &:hover,
    &:hover svg {
      color: var(--primary);
    }

    &:hover svg {
      translate: 2px -2px;
    }
  }

  p {
    margin-top: 0.35rem;
    font-size: 0.9375rem;
  }

  small {
    display: block;
    margin-top: 0.5rem;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 0.71875rem;
  }

  @media ${({ theme }) => theme.bp.tablet} {
    grid-template-columns: 1fr;
  }
`;
