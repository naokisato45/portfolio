import { useReducedMotion } from 'framer-motion';
import {
  StyledBrushStroke,
  StyledSectionHeader,
} from '../../styles/UI/StyledUI';
import { brushIn, fadeUp, revealProps } from '../../utils/animations';

const SectionHeader = ({ id, title, subtitle }) => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <StyledSectionHeader {...revealProps(shouldReduceMotion)} variants={fadeUp}>
      <StyledBrushStroke variants={brushIn} aria-hidden='true' />
      <h2 id={id}>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </StyledSectionHeader>
  );
};

export default SectionHeader;
