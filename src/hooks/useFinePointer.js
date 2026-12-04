import { useEffect, useState } from 'react';

const FINE_POINTER = '(hover: hover) and (pointer: fine)';

const matchesFinePointer = () =>
  typeof window !== 'undefined' &&
  Boolean(window.matchMedia?.(FINE_POINTER).matches);

// True when the main input is a mouse or trackpad, which can hover. Touch
// screens report false, so cursor effects stay off there.
export const useFinePointer = () => {
  const [fine, setFine] = useState(matchesFinePointer);

  useEffect(() => {
    const query = window.matchMedia?.(FINE_POINTER);
    if (!query) return undefined;
    const update = () => setFine(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return fine;
};
