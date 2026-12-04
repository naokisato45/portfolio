import { useEffect, useRef } from 'react';
import { useTheme } from 'styled-components';
import { StyledSeasonCanvas } from '../../styles/Hero/StyledHero';

const TAU = Math.PI * 2;

// Colours drawn from traditional Japanese colours (伝統色), deepened on the
// light theme so they still read against paper.
const PALETTES = {
  // 桜色, 薄紅, 撫子色: cherry blossom pinks.
  spring: {
    light: ['#eba3b6', '#f2b8c6', '#e48ea6'],
    dark: ['#f4bccb', '#f8d5de', '#e9a3b6'],
  },
  // 藍色, 浅葱色: indigo and pale blue-green water.
  summer: {
    light: ['#165e83', '#2a83a2'],
    dark: ['#7fb8d6', '#9fd3e0'],
  },
  // 紅葉色, 朱色, 山吹色, 柿色: maple reds, vermilion, golden yellow.
  autumn: {
    light: ['#bb5548', '#d9622b', '#c98a0b', '#a7413a'],
    dark: ['#e07a6a', '#f08a4b', '#f2b84b', '#d9655a'],
  },
  // 白群, 白練: pale blue-white on paper, soft white at night.
  winter: {
    light: ['#9db5d3', '#b3c6de'],
    dark: ['#f3f3f2', '#dfe6ee'],
  },
};

// How each season's particles fall. Speeds are in px/s, sizes in px.
// `density` is particles per px² of hero, capped at `max`.
const PARTICLES = {
  spring: {
    shape: 'petal',
    density: 1 / 26000,
    max: 46,
    fall: [26, 52],
    drift: [12, 30],
    size: [4.5, 7.5],
    sway: [10, 26],
    alpha: [0.55, 0.9],
  },
  autumn: {
    shape: 'leaf',
    density: 1 / 40000,
    max: 30,
    fall: [30, 58],
    drift: [-6, 10],
    size: [8, 13],
    sway: [16, 38],
    alpha: [0.55, 0.85],
  },
  winter: {
    shape: 'snow',
    density: 1 / 15000,
    max: 80,
    fall: [14, 34],
    drift: [-3, 6],
    size: [1, 2.6],
    sway: [6, 14],
    alpha: [0.5, 0.95],
  },
};

// Ambient mode, while the visitor is idle: up to 70% more particles, 30%
// larger and 45% slower; the water lines swell, slow and gain two more.
// Eases in over a few seconds and back out within half a second of any input.
const AMBIENT = {
  count: 0.7,
  size: 0.3,
  slow: 0.45,
  easeIn: 2.5,
  easeOut: 0.45,
};
// Seconds for a particle added in ambient mode to fade in, and for one that
// is no longer needed to fade out.
const FADE_IN = 1.2;
const FADE_OUT = 0.45;

const between = ([min, max]) => min + Math.random() * (max - min);
const smooth = t => t * t * (3 - 2 * t);

// Unit-sized shapes, scaled per particle when drawn.
const petalShape = () => {
  // A sakura petal: narrow at the base, with the notch at its outer edge.
  const path = new Path2D();
  path.moveTo(0, 1);
  path.bezierCurveTo(0.75, 0.3, 0.75, -0.55, 0.42, -0.85);
  path.quadraticCurveTo(0.2, -1, 0, -0.68);
  path.quadraticCurveTo(-0.2, -1, -0.42, -0.85);
  path.bezierCurveTo(-0.75, -0.55, -0.75, 0.3, 0, 1);
  path.closePath();
  return path;
};

const leafShape = () => {
  // An iroha-momiji (Japanese maple) leaf: seven pointed lobes, the middle
  // one longest, with a stem at the bottom. Angles in degrees, -90 is up.
  const lobes = [
    [-200, 0.46],
    [-162, 0.7],
    [-126, 0.86],
    [-90, 1],
    [-54, 0.86],
    [-18, 0.7],
    [20, 0.46],
  ];
  const polar = (degrees, radius) => [
    Math.cos((degrees * Math.PI) / 180) * radius,
    Math.sin((degrees * Math.PI) / 180) * radius,
  ];
  const points = [polar(90, 0.2)];
  lobes.forEach(([angle, length], index) => {
    const valley = index === 0 ? angle - 22 : (lobes[index - 1][0] + angle) / 2;
    points.push(polar(valley, 0.34));
    points.push(polar(angle - 10, length * 0.66));
    points.push(polar(angle, length));
    points.push(polar(angle + 10, length * 0.66));
  });
  points.push(polar(lobes[lobes.length - 1][0] + 22, 0.34));

  const path = new Path2D();
  points.forEach(([x, y], index) =>
    index === 0 ? path.moveTo(x, y) : path.lineTo(x, y)
  );
  path.closePath();
  const stem = new Path2D();
  stem.rect(-0.03, 0.12, 0.06, 0.5);
  return { path, stem };
};

const createParticle = (config, width, height, anywhere, fade = 1) => {
  const size = between(config.size);
  return {
    fade,
    leaving: false,
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -size * 3 - Math.random() * 40,
    size,
    fall: between(config.fall),
    drift: between(config.drift),
    sway: between(config.sway),
    swaySpeed: between([0.5, 1.2]),
    phase: Math.random() * TAU,
    rotation: Math.random() * TAU,
    spin: between([-1.4, 1.4]),
    flip: Math.random() * TAU,
    flipSpeed: between([1.2, 2.8]),
    alpha: between(config.alpha),
    tone: Math.floor(Math.random() * 12),
  };
};

// Seasonal layer behind the hero: cherry petals in spring, flowing water
// lines (流水) in summer, maple leaves in autumn and snow in winter. It pauses
// whenever the hero is off screen, and draws a single still frame when
// `paused` (the pause button, or prefers-reduced-motion). `ambient` deepens
// the scene while the visitor is idle (see AMBIENT).
const SeasonalLayer = ({ season, paused, ambient = false }) => {
  const theme = useTheme();
  const canvasRef = useRef(null);
  // Kept across re-renders, so a theme switch or pause keeps every petal
  // where it was. `ambient` runs from 0 to 1 as the scene eases in.
  const stateRef = useRef({ season: null, particles: [], time: 0, ambient: 0 });
  // Read by the animation loop, so going idle does not restart it.
  const ambientRef = useRef(ambient);

  useEffect(() => {
    ambientRef.current = ambient;
  }, [ambient]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context) return undefined;

    const colours = PALETTES[season][theme.name === 'dark' ? 'dark' : 'light'];
    const config = PARTICLES[season];
    const shapes = { petal: petalShape(), leaf: leafShape() };
    const state = stateRef.current;
    if (state.season !== season) {
      state.season = season;
      state.particles = [];
    }
    // A still frame always shows the ordinary scene.
    if (paused) state.ambient = 0;

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let onScreen = true;

    const particleTarget = () =>
      Math.round(
        Math.min(config.max, width * height * config.density) *
          (1 + AMBIENT.count * smooth(state.ambient))
      );

    // Fills the scene at once, on first draw and resize.
    const fillParticles = () => {
      if (!config) return;
      state.particles = state.particles.filter(particle => !particle.leaving);
      const target = particleTarget();
      while (state.particles.length < target) {
        state.particles.push(createParticle(config, width, height, true));
      }
      state.particles.length = target;
    };

    // Adds or retires particles as ambient mode comes and goes. Both fade, so
    // nothing pops in or out.
    const balanceParticles = () => {
      const target = particleTarget();
      let active = state.particles.filter(particle => !particle.leaving).length;
      for (; active < target; active += 1) {
        state.particles.push(createParticle(config, width, height, true, 0));
      }
      for (
        let index = state.particles.length - 1;
        index >= 0 && active > target;
        index -= 1
      ) {
        if (!state.particles[index].leaving) {
          state.particles[index].leaving = true;
          active -= 1;
        }
      }
    };

    const update = seconds => {
      const goal = ambientRef.current ? 1 : 0;
      state.ambient =
        goal > state.ambient
          ? Math.min(goal, state.ambient + seconds / AMBIENT.easeIn)
          : Math.max(goal, state.ambient - seconds / AMBIENT.easeOut);
      // Scene time runs slower in ambient mode.
      const advance = seconds * (1 - AMBIENT.slow * smooth(state.ambient));
      state.time += advance;
      if (!config) return;
      balanceParticles();
      for (let index = state.particles.length - 1; index >= 0; index -= 1) {
        const particle = state.particles[index];
        particle.fade = particle.leaving
          ? particle.fade - seconds / FADE_OUT
          : Math.min(1, particle.fade + seconds / FADE_IN);
        particle.y += particle.fall * advance;
        particle.x += particle.drift * advance;
        particle.phase += particle.swaySpeed * advance;
        particle.rotation += particle.spin * advance;
        particle.flip += particle.flipSpeed * advance;
        const fallenOut = particle.y - particle.size * 3 > height;
        if (particle.leaving && (particle.fade <= 0 || fallenOut)) {
          state.particles.splice(index, 1);
        } else if (fallenOut) {
          state.particles[index] = createParticle(config, width, height, false);
        } else if (particle.x < -40) {
          particle.x += width + 80;
        } else if (particle.x > width + 40) {
          particle.x -= width + 80;
        }
      }
    };

    const drawWaves = mix => {
      // Five thin lines flowing gently across the bottom of the hero, and
      // two more, fainter, in ambient mode.
      context.lineWidth = 1.25;
      for (let line = 0; line < 7; line += 1) {
        const extra = line >= 5;
        if (extra && mix === 0) break;
        const baseline = height - 30 - line * 15;
        const amplitude = (4 + line * 1.6) * (1 + 0.4 * mix);
        const wavelength = 200 + line * 60;
        const offset = state.time * (0.3 + line * 0.08) + line * 1.7;
        context.globalAlpha =
          (extra ? 0.09 * mix : 0.32 - line * 0.05) * (1 + 0.3 * mix);
        context.strokeStyle = colours[line % colours.length];
        context.beginPath();
        for (let x = 0; x <= width + 8; x += 8) {
          const y =
            baseline + Math.sin((x / wavelength) * TAU - offset) * amplitude;
          if (x === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      }
    };

    const drawParticle = (particle, grow) => {
      const x = particle.x + Math.sin(particle.phase) * particle.sway;
      const size = particle.size * grow;
      const alpha = particle.alpha * Math.max(particle.fade, 0);
      context.globalAlpha = alpha;
      context.fillStyle = colours[particle.tone % colours.length];
      if (config.shape === 'snow') {
        // A faint halo round each flake softens it into snow, not dust.
        context.beginPath();
        context.arc(x, particle.y, size * 2.2, 0, TAU);
        context.globalAlpha = alpha * 0.18;
        context.fill();
        context.beginPath();
        context.arc(x, particle.y, size, 0, TAU);
        context.globalAlpha = alpha;
        context.fill();
        return;
      }
      // Petals and leaves tumble: they turn and flip over as they fall.
      context.save();
      context.translate(x, particle.y);
      context.rotate(particle.rotation);
      context.scale(size * Math.cos(particle.flip), size);
      if (config.shape === 'petal') {
        context.fill(shapes.petal);
      } else {
        context.fill(shapes.leaf.path);
        context.fill(shapes.leaf.stem);
      }
      context.restore();
    };

    const draw = () => {
      const mix = smooth(state.ambient);
      context.clearRect(0, 0, width, height);
      if (season === 'summer') drawWaves(mix);
      else {
        const grow = 1 + AMBIENT.size * mix;
        state.particles.forEach(particle => drawParticle(particle, grow));
      }
      context.globalAlpha = 1;
    };

    const step = now => {
      // Capped, so returning to the tab does not jump every particle.
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      update(seconds);
      draw();
      frame = requestAnimationFrame(step);
    };

    const start = () => {
      if (frame || paused || !onScreen) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      fillParticles();
      draw();
    };

    resize();
    start();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    intersectionObserver.observe(canvas);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [season, paused, theme.name]);

  return <StyledSeasonCanvas ref={canvasRef} aria-hidden='true' />;
};

export default SeasonalLayer;
