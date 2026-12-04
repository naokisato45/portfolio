import { useId } from 'react';
import styled, { keyframes } from 'styled-components';

// The brush travels clockwise round the ring, from one side of the opening
// to the other.
const drawRing = keyframes`
  to { stroke-dashoffset: 0; }
`;

// The vermilion point lands like a seal pressed onto the paper.
const stampDot = keyframes`
  0% { opacity: 0; transform: scale(1.9); }
  60% { opacity: 1; transform: scale(0.88); }
  100% { opacity: 1; transform: scale(1); }
`;

// Circumference of the drawing mask's circle (r = 15), rounded up.
const BRUSH_LENGTH = 95;

const StyledLogoSvg = styled.svg`
  .enso-brush {
    stroke-dasharray: ${BRUSH_LENGTH};
    stroke-dashoffset: ${BRUSH_LENGTH};
    animation: ${drawRing} 1.05s cubic-bezier(0.55, 0.05, 0.3, 1) 0.15s forwards;
  }

  .enso-dot {
    opacity: 0;
    transform-box: fill-box;
    transform-origin: center;
    animation: ${stampDot} 0.45s cubic-bezier(0.3, 0.7, 0.4, 1) 1.15s forwards;
  }
`;

// Ensō mark drawn inline so the ring takes the text colour of each theme and
// the point takes the accent. public/logo.svg is the same mark as a favicon.
// With `animated`, the ring paints itself in one brush stroke and the point
// is stamped in after it (about 1.6s, once per mount).
const Logo = ({ animated = false, ...props }) => {
  // Each copy of the logo needs its own mask ids.
  const id = useId().replace(/:/g, '');
  const openingId = `enso-opening-${id}`;
  const brushId = `enso-brush-${id}`;

  return (
    <StyledLogoSvg
      viewBox='0 0 48 48'
      aria-hidden='true'
      focusable='false'
      {...props}
    >
      <defs>
        {/* Cuts the opening in the upper right of the ring. */}
        <mask id={openingId}>
          <rect width='48' height='48' fill='#fff' />
          <path d='M24 24 40 1 47 9Z' fill='#000' />
        </mask>
        {animated && (
          // A wide stroke along the ring that reveals it as the dash grows.
          // It starts at -33°, the clockwise edge of the opening.
          <mask id={brushId}>
            <circle
              className='enso-brush'
              cx='24'
              cy='24'
              r='15'
              fill='none'
              stroke='#fff'
              strokeWidth='10'
              transform='rotate(-33 24 24)'
            />
          </mask>
        )}
      </defs>
      <g mask={`url(#${openingId})`}>
        <path
          d='M24 5a19 19 0 1 0 0 38a19 19 0 1 0 0-38Z M26 8.5a13.5 13.5 0 1 0 0 27a13.5 13.5 0 1 0 0-27Z'
          fill='currentColor'
          fillRule='evenodd'
          mask={animated ? `url(#${brushId})` : undefined}
        />
      </g>
      <circle
        className={animated ? 'enso-dot' : undefined}
        cx='26'
        cy='22'
        r='4'
        fill='var(--primary)'
      />
    </StyledLogoSvg>
  );
};

export default Logo;
