import styled from 'styled-components';
import Hanko from '../../components/UI/Hanko';

// The bottom padding clears the fixed back-to-top button (its offset plus its
// 2.75rem height, plus 1rem), so it never covers the last row of links.
export const StyledFooter = styled.footer`
  padding: 3.5rem 0 5.25rem;
  background-color: var(--footer-bg);
  color: #f2f0eb;

  @media ${({ theme }) => theme.bp.mobile} {
    padding-bottom: 4.75rem;
  }

  @media print {
    padding-bottom: 2rem;
  }
`;

export const StyledFooterTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 2.5rem;

  h2 {
    margin-bottom: 0.35rem;
    color: #f2f0eb;
    font-size: 1.75rem;
  }

  p {
    color: rgba(242, 240, 235, 0.6);
    font-size: 0.9375rem;
  }

  @media ${({ theme }) => theme.bp.tablet} {
    flex-direction: column;
    align-items: flex-start;
  }
`;

// Name and tagline with the personal seal stamped beside them.
export const StyledFooterSignature = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
`;

// Seal-ink vermilion, a little redder than the accent; the footer is dark in
// both themes, so one colour works for both.
export const StyledHanko = styled(Hanko)`
  flex-shrink: 0;
  width: 3.5rem;
  height: 3.5rem;
  color: #e25b3a;
  rotate: -8deg;
`;

export const StyledFooterLinks = styled.ul`
  display: flex;
  gap: 0.5rem;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border: 1px solid rgba(242, 240, 235, 0.16);
    border-radius: var(--radius-sm);
    color: rgba(242, 240, 235, 0.8);
    transition: border-color 0.2s ease, color 0.2s ease,
      background-color 0.2s ease;
  }

  a:hover {
    border-color: var(--primary);
    background-color: var(--primary);
    color: var(--on-primary);
  }

  svg {
    width: 1rem;
    height: 1rem;
  }
`;

export const StyledFooterBottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(242, 240, 235, 0.1);

  p {
    color: rgba(242, 240, 235, 0.5);
    font-size: 0.8125rem;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.5rem;
  }

  ul a {
    color: rgba(242, 240, 235, 0.65);
    font-size: 0.8125rem;
    font-weight: 500;
  }

  ul a:hover {
    color: #f2f0eb;
  }

  @media ${({ theme }) => theme.bp.tablet} {
    flex-direction: column-reverse;
    align-items: flex-start;
  }
`;
