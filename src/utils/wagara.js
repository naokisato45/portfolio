// Traditional Japanese patterns (wagara) as tiling SVG backgrounds.

const round = value => Math.round(value * 100) / 100;
const point = ([x, y]) => `${round(x)} ${round(y)}`;

// Parentheses are escaped too (encodeURIComponent leaves them): the CSS
// parser in styled-components ends a url( at the first ")", even inside the
// quotes, and drops or misplaces every rule after it. The tile's rgba()
// stroke colour would otherwise break the hero's styles.
const toDataUri = svg =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29')}")`;

// Asanoha (麻の葉, hemp leaf): a lattice of equilateral triangles in which
// every triangle is also joined from its three corners to its centre.
//
// The tile is one triangle wide and two rows tall. Every line of the endless
// pattern that crosses the tile is drawn and the tile clips it, so lines that
// run over a tile edge continue in the next tile without a seam. With the
// default size of 56, the height 56·√3 ≈ 96.995 rounds to 97, so the tile
// repeats on whole pixels.
export const asanohaTile = ({ size = 56, color, strokeWidth = 1 }) => {
  const width = size;
  const height = Math.round(size * Math.sqrt(3));
  const rowHeight = height / 2;
  // Lattice point (row, k) sits at (k · size/2, row · rowHeight); a point
  // exists where row + k is even.
  const at = (row, k) => [(k * size) / 2, row * rowHeight];

  const segments = new Set();
  const addSegment = (a, b) => {
    const [from, to] = [point(a), point(b)].sort();
    segments.add(`M${from}L${to}`);
  };
  const addTriangle = corners => {
    const centre = [
      (corners[0][0] + corners[1][0] + corners[2][0]) / 3,
      (corners[0][1] + corners[1][1] + corners[2][1]) / 3,
    ];
    corners.forEach((corner, index) => {
      addSegment(corner, corners[(index + 1) % 3]);
      addSegment(corner, centre);
    });
  };

  // One ring of triangles around the tile covers every line that reaches it.
  for (let row = -1; row <= 2; row += 1) {
    for (let k = -4; k <= 6; k += 1) {
      if ((row + k) % 2 === 0) {
        addTriangle([at(row, k), at(row + 1, k - 1), at(row + 1, k + 1)]);
        addTriangle([at(row, k), at(row, k + 2), at(row + 1, k + 1)]);
      }
    }
  }

  const margin = strokeWidth;
  const inTile = segment => {
    const [x1, y1, x2, y2] = segment.slice(1).split(/[ L]/).map(Number);
    return (
      Math.max(x1, x2) >= -margin &&
      Math.min(x1, x2) <= width + margin &&
      Math.max(y1, y2) >= -margin &&
      Math.min(y1, y2) <= height + margin
    );
  };
  const path = [...segments].filter(inTile).join('');

  return {
    width,
    height,
    image: toDataUri(
      `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'><path d='${path}' fill='none' stroke='${color}' stroke-width='${strokeWidth}'/></svg>`
    ),
  };
};
