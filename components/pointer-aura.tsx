'use client';

import { useEffect, useRef } from 'react';

/** A desktop-only visual trail. It never intercepts clicks or replaces the cursor. */
export function PointerAura() {
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const aura = auraRef.current;
    if (!aura) return;

    let frame = 0;
    let targetX = -120;
    let targetY = -120;
    let currentX = -120;
    let currentY = -120;

    const render = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      aura.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      aura.classList.add('is-visible');
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    const onPointerLeave = () => aura.classList.remove('is-visible');

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return <div ref={auraRef} className="next-pointer-aura" aria-hidden="true" />;
}
