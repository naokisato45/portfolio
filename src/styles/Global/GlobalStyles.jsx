import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    --primary: ${({ theme }) => theme.primary};
    --primary-hover: ${({ theme }) => theme.primaryHover};
    --on-primary: ${({ theme }) => theme.onPrimary};
    --primary-soft: ${({ theme }) => theme.primarySoft};
    --selection: ${({ theme }) => theme.selection};
    --ink: ${({ theme }) => theme.ink};
    --ink-hover: ${({ theme }) => theme.inkHover};
    --on-ink: ${({ theme }) => theme.onInk};
    --success: ${({ theme }) => theme.success};
    --accent: ${({ theme }) => theme.accent};
    --info: ${({ theme }) => theme.info};
    --bg: ${({ theme }) => theme.bg};
    --bg-alt: ${({ theme }) => theme.bgAlt};
    --surface: ${({ theme }) => theme.surface};
    --surface-on-alt: ${({ theme }) => theme.surfaceOnAlt};
    --surface-muted: ${({ theme }) => theme.surfaceMuted};
    --text: ${({ theme }) => theme.text};
    --text-body: ${({ theme }) => theme.textBody};
    --text-secondary: ${({ theme }) => theme.textSecondary};
    --text-muted: ${({ theme }) => theme.textMuted};
    --border: ${({ theme }) => theme.border};
    --border-strong: ${({ theme }) => theme.borderStrong};
    --card-border: ${({ theme }) => theme.cardBorder};
    --tag-bg: ${({ theme }) => theme.tagBg};
    --shadow: ${({ theme }) => theme.shadow};
    --shadow-hover: ${({ theme }) => theme.shadowHover};
    --shadow-float: ${({ theme }) => theme.shadowFloat};
    --nav-bg: ${({ theme }) => theme.navBg};
    --panel-bg: ${({ theme }) => theme.panelBg};
    --footer-bg: ${({ theme }) => theme.footerBg};
    --code-bg: ${({ theme }) => theme.codeBg};
    --code-border: ${({ theme }) => theme.codeBorder};
    --font-display: ${({ theme }) => theme.fonts.display};
    --font-sans: ${({ theme }) => theme.fonts.sans};
    --font-mono: ${({ theme }) => theme.fonts.mono};
    --radius: 0.625rem;
    --radius-sm: 0.375rem;
    --nav-height: 4.25rem;
    --ease: cubic-bezier(0.4, 0, 0.2, 1);
    --transition: all 0.25s var(--ease);
    /* Cards read this, and each Section sets it for its own background. */
    --card-bg: var(--surface);
    color-scheme: ${({ theme }) => theme.name};
  }

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    /* Keeps anchored sections clear of the fixed navbar. */
    scroll-padding-top: var(--nav-height);
    -webkit-text-size-adjust: 100%;
    scrollbar-width: thin;
    scrollbar-color: var(--border-strong) transparent;
  }

  body {
    font-family: var(--font-sans);
    font-size: 1rem;
    color: var(--text);
    background-color: var(--bg);
    line-height: 1.65;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-feature-settings: 'cv11', 'ss01';
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 600;
    line-height: 1.2;
    color: var(--text);
    text-wrap: balance;
  }

  /* Serif for the larger headings; card titles and labels stay in Inter. */
  h1, h2, h3 {
    font-family: var(--font-display);
    letter-spacing: -0.015em;
  }

  h4, h5, h6 {
    font-family: var(--font-sans);
    letter-spacing: -0.005em;
  }

  p {
    color: var(--text-secondary);
    text-wrap: pretty;
  }

  a {
    color: var(--primary);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  a:hover {
    color: var(--primary-hover);
  }

  img, picture, svg, video {
    display: block;
    max-width: 100%;
  }

  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    cursor: pointer;
  }

  ul, ol {
    list-style: none;
  }

  ::selection {
    background-color: var(--selection);
  }

  :focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 3px;
    border-radius: 0.25rem;
  }

  /* <main> takes focus from the skip link; it needs no ring of its own. */
  main:focus {
    outline: none;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default GlobalStyles;
