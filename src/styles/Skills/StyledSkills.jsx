import styled from 'styled-components';
import { motion } from 'framer-motion';
import { cardStyles, hoverLift, labelStyles } from '../UI/StyledUI';

export const StyledSkillGroup = styled.div`
  & + & {
    margin-top: 3.5rem;
  }

  h3 {
    ${labelStyles}
    margin-bottom: 1.5rem;
  }
`;

export const StyledSkillGrid = styled(motion.ul)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
`;

export const StyledSkillCard = styled(motion.li)`
  ${cardStyles}
  ${hoverLift()}
  padding: 1.5rem 1.5rem 1.625rem;

  h4 {
    margin: 1.25rem 0 0.5rem;
    font-size: 1.0625rem;
  }

  p {
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 0.78125rem;
    line-height: 1.7;
  }
`;
