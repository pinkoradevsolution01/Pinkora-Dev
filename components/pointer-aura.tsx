'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const NO_PARTICLE_SELECTOR = [
  'a', 'button', 'input', 'textarea', 'select', 'option', 'video', 'img', 'svg',
  'h1', 'h2', 'h3', 'h4', 'p', 'li', 'label',
  '.manga-hero', '.next-video-hero', '.manga-summoning', '.manga-assassin-video',
  '.next-assistant', '.next-header', '.next-footer', '[data-no-particle-field]',
].join(',');

/** Light-theme-only ambient particles for ordinary background surfaces. */
export function PointerAura() {
  const activeRef = useRef(false);
  const pointerX = useMotionValue(-180);
  const pointerY = useMotionValue(-180);
  const springX = useSpring(pointerX, { stiffness: 650, damping: 40, mass: 0.32 });
  const springY = useSpring(pointerY, { stiffness: 650, damping: 40, mass: 0.32 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const target = event.target;
      const isLightTheme = document.documentElement.dataset.theme === 'light';
      const isEligible = isLightTheme && target instanceof Element && !target.closest(NO_PARTICLE_SELECTOR);
      if (isEligible !== activeRef.current) {
        activeRef.current = isEligible;
        setIsVisible(isEligible);
      }
      if (!isEligible) return;
      pointerX.set(event.clientX - 72);
      pointerY.set(event.clientY - 72);
    };
    const onPointerLeave = () => {
      activeRef.current = false;
      setIsVisible(false);
    };

    const themeObserver = new MutationObserver(onPointerLeave);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      themeObserver.disconnect();
    };
  }, [pointerX, pointerY]);

  return (
    <motion.div
      className={`jv-light-particle-field${isVisible ? ' is-visible' : ''}`}
      style={{ x: springX, y: springY }}
      aria-hidden="true"
    >
      {Array.from({ length: 13 }, (_, index) => <i key={index} />)}
    </motion.div>
  );
}
