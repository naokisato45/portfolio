import { useEffect, useState } from 'react';

const MINUTE = 60 * 1000;

// The current time, refreshed on every minute boundary, so anything derived
// from it (a clock, a greeting) never lags the real minute.
export const useNow = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let interval;
    const timeout = setTimeout(() => {
      setNow(new Date());
      interval = setInterval(() => setNow(new Date()), MINUTE);
    }, MINUTE - (Date.now() % MINUTE));
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return now;
};
