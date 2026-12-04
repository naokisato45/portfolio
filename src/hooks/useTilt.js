import { useEffect } from 'react';

const clamp = (value, limit) => Math.min(Math.max(value, -limit), limit);

// Turns `target` up to `max` degrees to face the cursor while the cursor is
// over `area`, and lets it settle back when the cursor leaves. The angles go
// into --tilt-x and --tilt-y for the target's own CSS (transform and
// transition, applied while it carries data-tilt), so mouse movement never
// re-renders React. Touch input is ignored.
export const useTilt = (areaRef, targetRef, { enabled = true, max = 5 }) => {
  useEffect(() => {
    const area = areaRef.current;
    const target = targetRef.current;
    if (!enabled || !area || !target) return undefined;

    let frame = 0;
    let pointer = null;

    const render = () => {
      frame = 0;
      let turnX = 0;
      let turnY = 0;
      if (pointer) {
        const card = target.getBoundingClientRect();
        const bounds = area.getBoundingClientRect();
        // -1 to 1: the cursor's offset from the card's centre, against half
        // the area, so the card follows the cursor anywhere in the area.
        const x = clamp(
          (pointer.x - (card.left + card.width / 2)) / (bounds.width / 2),
          1
        );
        const y = clamp(
          (pointer.y - (card.top + card.height / 2)) / (bounds.height / 2),
          1
        );
        turnX = -y * max;
        turnY = x * max;
      }
      target.style.setProperty('--tilt-x', `${turnX.toFixed(2)}deg`);
      target.style.setProperty('--tilt-y', `${turnY.toFixed(2)}deg`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const handleMove = event => {
      if (event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const handleLeave = () => {
      pointer = null;
      schedule();
    };

    target.setAttribute('data-tilt', '');
    area.addEventListener('pointermove', handleMove, { passive: true });
    area.addEventListener('pointerleave', handleLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', handleMove);
      area.removeEventListener('pointerleave', handleLeave);
      target.removeAttribute('data-tilt');
      target.style.removeProperty('--tilt-x');
      target.style.removeProperty('--tilt-y');
    };
  }, [areaRef, targetRef, enabled, max]);
};
