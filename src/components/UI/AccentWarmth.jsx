import { useMemo } from 'react';
import { createGlobalStyle, useTheme } from 'styled-components';
import { useNow } from '../../hooks/useNow';
import { shiftHue, warmthShift } from '../../utils/warmth';

// html:root outranks GlobalStyles' :root, so these win whatever the order
// the two style blocks are inserted in.
const WarmthStyles = createGlobalStyle`
  html:root {
    --primary: ${({ $colours }) => $colours.primary};
    --primary-hover: ${({ $colours }) => $colours.primaryHover};
    --primary-soft: ${({ $colours }) => $colours.primarySoft};
    --selection: ${({ $colours }) => $colours.selection};
  }
`;

// Warms or cools the accent a few degrees by the visitor's clock: coral in
// the morning, amber in the evening (see utils/warmth.js). A leaf component,
// so the once-a-minute clock re-renders nothing else.
const AccentWarmth = () => {
  const { primary, primaryHover, primarySoft, selection } = useTheme();
  const shift = warmthShift(useNow());

  const colours = useMemo(
    () => ({
      primary: shiftHue(primary, shift),
      primaryHover: shiftHue(primaryHover, shift),
      primarySoft: shiftHue(primarySoft, shift),
      selection: shiftHue(selection, shift),
    }),
    [primary, primaryHover, primarySoft, selection, shift]
  );

  return <WarmthStyles $colours={colours} />;
};

export default AccentWarmth;
