// Accent warmth by time of day: the vermilion accent turns a few degrees
// towards coral in the morning and towards amber in the evening, and is the
// theme's own vermilion around midday.
//
// The hue turns in OKLCH, where a hue change does not change how light a
// colour looks. The lightness is then fine-tuned so the colour keeps the
// theme token's exact luminance, and with it the token's contrast against
// the page. Chroma comes down only if the turned colour would fall outside
// sRGB.

const MAX_SHIFT = 7; // degrees

// -7° (coral) at 06:30, the theme colour at 12:30 and 00:30, +7° (amber) at
// 18:30, in quarter-degree steps.
export const warmthShift = date => {
  const hours = date.getHours() + date.getMinutes() / 60;
  const degrees = -MAX_SHIFT * Math.cos((2 * Math.PI * (hours - 6.5)) / 24);
  return Math.round(degrees * 4) / 4;
};

const toLinear = channel =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
const toGamma = channel =>
  channel <= 0.0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - 0.055;

// Björn Ottosson's OKLab matrices, on linear sRGB.
const toOklab = ([r, g, b]) => {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const fromOklab = ([lightness, a, b]) => {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};

// WCAG relative luminance, from linear sRGB.
const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

const inGamut = rgb =>
  rgb.every(channel => channel >= -1e-4 && channel <= 1 + 1e-4);

// '#rrggbb' or 'rgba(r, g, b, a)' to [r, g, b] (0-255) and alpha.
const parseColour = colour => {
  if (colour.startsWith('#')) {
    return {
      rgb: [1, 3, 5].map(index => parseInt(colour.slice(index, index + 2), 16)),
      alpha: null,
    };
  }
  const [r, g, b, alpha] = colour.match(/[\d.]+/g).map(Number);
  return { rgb: [r, g, b], alpha: alpha ?? null };
};

const formatColour = (rgb, alpha) => {
  const channels = rgb.map(channel =>
    Math.round(Math.min(Math.max(toGamma(channel), 0), 1) * 255)
  );
  if (alpha !== null) return `rgba(${channels.join(', ')}, ${alpha})`;
  return `#${channels
    .map(channel => channel.toString(16).padStart(2, '0'))
    .join('')}`;
};

// Lightness at which the given chroma and hue reach the target luminance.
const lightnessFor = (target, chroma, hue) => {
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);
  let low = 0;
  let high = 1;
  for (let step = 0; step < 32; step += 1) {
    const middle = (low + high) / 2;
    if (luminance(fromOklab([middle, a, b])) < target) low = middle;
    else high = middle;
  }
  return fromOklab([(low + high) / 2, a, b]);
};

// The colour with its hue turned by `degrees`, at the same luminance.
export const shiftHue = (colour, degrees) => {
  if (!degrees) return colour;
  const { rgb, alpha } = parseColour(colour);
  const linear = rgb.map(channel => toLinear(channel / 255));
  const target = luminance(linear);
  const [, a, b] = toOklab(linear);
  const hue = Math.atan2(b, a) + (degrees * Math.PI) / 180;
  let chroma = Math.hypot(a, b);
  let shifted = lightnessFor(target, chroma, hue);
  for (let step = 0; step < 40 && !inGamut(shifted); step += 1) {
    chroma *= 0.97;
    shifted = lightnessFor(target, chroma, hue);
  }
  return formatColour(shifted, alpha);
};
