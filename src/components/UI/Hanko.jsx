import { useId } from 'react';

// Height inside the ring that the characters share, top to bottom.
const COLUMN_TOP = 7;
const COLUMN_HEIGHT = 34;

// 印鑑 (hanko): a round personal seal in vermilion ink, stamped beside the
// name as on a Japanese document. The characters run top to bottom, and a
// noise filter leaves the speckles and soft edges of a real impression.
// `label` becomes a hover tooltip; the seal is hidden from screen readers,
// since the name is already written beside it.
const Hanko = ({ name, label, ...props }) => {
  const filterId = `hanko-ink-${useId().replace(/:/g, '')}`;
  const characters = [...name];
  const cell = COLUMN_HEIGHT / characters.length;
  const fontSize = Math.min(26, cell * 0.97);
  // Seal characters are cut wider than type, to fill the round face.
  const widen = characters.length > 1 ? 1.12 : 1;

  return (
    <svg viewBox='0 0 48 48' aria-hidden='true' focusable='false' {...props}>
      {label && <title>{label}</title>}
      <defs>
        <filter id={filterId} x='-10%' y='-10%' width='120%' height='120%'>
          <feTurbulence
            type='fractalNoise'
            baseFrequency='0.9'
            numOctaves='2'
            seed='7'
            result='noise'
          />
          {/* Keeps the ink solid except where the noise peaks. */}
          <feColorMatrix
            in='noise'
            type='matrix'
            values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -5 3.6'
            result='speckle'
          />
          <feComposite
            in='SourceGraphic'
            in2='speckle'
            operator='in'
            result='inked'
          />
          <feTurbulence
            type='fractalNoise'
            baseFrequency='0.08'
            numOctaves='1'
            seed='3'
            result='warp'
          />
          <feDisplacementMap
            in='inked'
            in2='warp'
            scale='1.4'
            xChannelSelector='R'
            yChannelSelector='G'
          />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`} fill='currentColor'>
        <circle
          cx='24'
          cy='24'
          r='21.4'
          fill='none'
          stroke='currentColor'
          strokeWidth='2.6'
        />
        {characters.map((character, index) => (
          <text
            key={`${character}-${index}`}
            transform={`translate(24 ${
              COLUMN_TOP + cell * (index + 0.5)
            }) scale(${widen} 1)`}
            textAnchor='middle'
            dominantBaseline='central'
            fontSize={fontSize}
            fontWeight='600'
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {character}
          </text>
        ))}
      </g>
    </svg>
  );
};

export default Hanko;
