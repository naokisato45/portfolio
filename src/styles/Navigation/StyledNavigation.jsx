import styled, { css } from 'styled-components';

export const StyledNavbar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  border-bottom: 1px solid var(--border);
  background-color: var(--nav-bg);
  backdrop-filter: saturate(1.4) blur(14px);
  -webkit-backdrop-filter: saturate(1.4) blur(14px);
  transition: background-color 0.3s ease, border-color 0.3s ease;
`;

export const StyledNavInner = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  max-width: 1200px;
  height: var(--nav-height);
  margin: 0 auto;
  padding: 0 2rem;

  @media ${({ theme }) => theme.bp.tablet} {
    padding: 0 1.5rem;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    gap: 1rem;
    padding: 0 1.25rem;
  }
`;

export const StyledBrand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
  color: var(--text);

  svg {
    flex-shrink: 0;
    width: 2rem;
    height: 2rem;
    transition: transform 0.4s var(--ease);
  }

  /* The name gives way first if a narrow phone runs out of room. */
  span {
    overflow: hidden;
    font-family: var(--font-display);
    font-size: 1.1875rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &:hover {
    color: var(--text);
  }

  &:hover svg {
    transform: rotate(-20deg);
  }

  @media ${({ theme }) => theme.bp.mobile} {
    span {
      font-size: 1.0625rem;
    }
  }

  @media (max-width: 22.4375em) {
    span {
      display: none;
    }
  }
`;

export const StyledNavLinks = styled.ul`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  margin-left: auto;

  @media ${({ theme }) => theme.bp.laptop} {
    position: fixed;
    top: var(--nav-height);
    left: 0;
    width: 100%;
    height: calc(100vh - var(--nav-height));
    height: calc(100dvh - var(--nav-height));
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 0;
    padding: 1.5rem;
    overflow-y: auto;
    background-color: var(--bg);
    transform: translateX(${({ $open }) => ($open ? '0' : '-100%')});
    visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
    transition: transform 0.3s var(--ease), visibility 0.3s;
  }
`;

export const StyledNavLink = styled.a`
  position: relative;
  display: block;
  color: ${({ $active }) =>
    $active ? 'var(--text)' : 'var(--text-secondary)'};
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.5rem;
  white-space: nowrap;

  /* Accent bar over the navbar's bottom border, under the active link. */
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc((var(--nav-height) - 1.5rem) / -2 - 1px);
    height: 2px;
    background-color: var(--primary);
    transform: scaleX(${({ $active }) => ($active ? 1 : 0)});
    transform-origin: left;
    transition: transform 0.3s var(--ease);
  }

  &:hover {
    color: var(--text);
  }

  /* In the mobile panel the links become full-width rows. */
  @media ${({ theme }) => theme.bp.laptop} {
    padding: 1rem 0;
    border-bottom: 1px solid var(--border);
    color: var(--text);
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 600;

    &::after {
      display: none;
    }

    ${({ $active }) =>
      $active &&
      css`
        color: var(--primary);
      `}

    &:hover {
      color: var(--primary);
    }
  }
`;

export const StyledNavControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
  padding-left: 1.5rem;
  border-left: 1px solid var(--border);

  @media ${({ theme }) => theme.bp.laptop} {
    margin-left: auto;
    padding-left: 0;
    border-left: none;
  }

  @media ${({ theme }) => theme.bp.mobile} {
    gap: 0.375rem;
  }
`;

export const StyledControlButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  height: 2.25rem;
  padding: 0 0.75rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: transparent;
  color: var(--text-secondary);
  font-size: 0.8125rem;
  font-weight: 500;
  transition: background-color 0.2s ease, border-color 0.2s ease,
    color 0.2s ease;

  svg {
    width: 0.875rem;
    height: 0.875rem;
  }

  &:hover {
    border-color: var(--border-strong);
    background-color: var(--surface-muted);
    color: var(--text);
  }

  ${({ $square }) =>
    $square &&
    css`
      width: 2.25rem;
      padding: 0;
    `}

  /* On phones the language button shows just its label. */
  @media ${({ theme }) => theme.bp.mobile} {
    svg:not(:only-child) {
      display: none;
    }
  }
`;

export const StyledMenuToggle = styled.button`
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);

  span {
    display: block;
    width: 16px;
    height: 1.5px;
    border-radius: 1px;
    background-color: var(--text);
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  ${({ $open }) =>
    $open &&
    css`
      span:nth-child(1) {
        transform: translateY(6.5px) rotate(45deg);
      }
      span:nth-child(2) {
        opacity: 0;
      }
      span:nth-child(3) {
        transform: translateY(-6.5px) rotate(-45deg);
      }
    `}

  @media ${({ theme }) => theme.bp.laptop} {
    display: flex;
  }
`;

// Reading progress: a hairline over the navbar's bottom border that grows from
// the left as the page scrolls (scaleX is set by useScrollProgress).
export const StyledProgress = styled.span`
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background-color: var(--primary);
  transform: scaleX(0);
  transform-origin: left;
  pointer-events: none;
`;
