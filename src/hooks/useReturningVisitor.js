const VISIT_KEY = 'ns-visited';
// Set in a tab whose first load was the visitor's first visit, so reloading
// during that visit does not turn it into a return.
const FIRST_SESSION_KEY = 'ns-first-session';

// Decided once per page load, outside React: StrictMode's double render, a
// render thrown away by Suspense, or a second caller cannot change the answer
// after the first visit has been stored.
const detectReturn = () => {
  try {
    if (sessionStorage.getItem(FIRST_SESSION_KEY) === '1') return false;
    if (localStorage.getItem(VISIT_KEY) === '1') return true;
    localStorage.setItem(VISIT_KEY, '1');
    sessionStorage.setItem(FIRST_SESSION_KEY, '1');
  } catch {
    // Storage can be blocked (private mode, settings): every visit is new.
  }
  return false;
};

const returning = typeof window === 'undefined' ? false : detectReturn();

// True when the visitor was here in an earlier session: they are greeted
// with おかえりなさい instead of the time of day, and the ensō logo appears
// already drawn.
export const useReturningVisitor = () => returning;
