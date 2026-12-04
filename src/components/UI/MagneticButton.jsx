import { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { StyledMagneticButton } from '../../styles/UI/StyledUI';
import { useFinePointer } from '../../hooks/useFinePointer';
import { useMagnetic } from '../../hooks/useMagnetic';

// A Button (same props) that leans towards the cursor once it comes within
// about 80px, with its label leaning a couple of pixels further, and springs
// back when the cursor moves away. Mouse and trackpad only, and still for
// visitors who prefer reduced motion.
const MagneticButton = ({ children, ...props }) => {
  const ref = useRef(null);
  const finePointer = useFinePointer();
  const shouldReduceMotion = useReducedMotion();
  useMagnetic(ref, { enabled: finePointer && !shouldReduceMotion });

  return (
    <StyledMagneticButton ref={ref} {...props}>
      <span>{children}</span>
    </StyledMagneticButton>
  );
};

export default MagneticButton;
