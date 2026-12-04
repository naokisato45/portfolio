import { useEffect, useState } from 'react';

// Input that counts as the visitor being active.
const ACTIVITY = [
  'pointermove',
  'pointerdown',
  'wheel',
  'scroll',
  'keydown',
  'touchstart',
];

// True after `timeout` ms without any input, and false again on the next
// input. Always false while `enabled` is false.
export const useIdle = (timeout, enabled = true) => {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    let timer = 0;
    let isIdle = false;

    const goIdle = () => {
      isIdle = true;
      setIdle(true);
    };
    const wake = () => {
      if (isIdle) {
        isIdle = false;
        setIdle(false);
      }
      clearTimeout(timer);
      timer = setTimeout(goIdle, timeout);
    };

    wake();
    ACTIVITY.forEach(type =>
      window.addEventListener(type, wake, { passive: true })
    );
    return () => {
      clearTimeout(timer);
      ACTIVITY.forEach(type => window.removeEventListener(type, wake));
      setIdle(false);
    };
  }, [timeout, enabled]);

  return enabled && idle;
};
