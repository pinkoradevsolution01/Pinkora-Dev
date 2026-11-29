'use client';

import Image from 'next/image';
import type { RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

type RooftopHeroArtProps = {
  scrollTarget: RefObject<HTMLElement | null>;
};

export function RooftopHeroArt({ scrollTarget }: RooftopHeroArtProps) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: scrollTarget, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 30, damping: 28, mass: 1.08 });
  const cityClip = useTransform(
    progress,
    [0, 0.4, 0.52, 0.78, 0.94],
    ['circle(0% at 78% 51%)', 'circle(0% at 78% 51%)', 'circle(6% at 78% 51%)', 'circle(46% at 78% 51%)', 'circle(150% at 78% 51%)'],
  );
  const riftOpacity = useTransform(progress, [0.4, 0.5, 0.74, 0.9], [0, 0.78, 0.24, 0]);
  const riftScale = useTransform(progress, [0.4, 0.72, 0.92], [0.35, 1.32, 2.9]);
  const smokeOpacity = useTransform(progress, [0.4, 0.54, 0.78, 0.94], [0, 0.94, 0.58, 0]);
  const smokeScale = useTransform(progress, [0.4, 0.72, 0.94], [0.72, 1.18, 1.5]);

  return (
    <figure className="manga-rooftop" aria-label="Shadowed rooftop sentinel overlooking a city at night">
      <Image className="manga-rooftop-city-background" src="/images/ember-lit-rooftop-city-plate.png" alt="" fill priority sizes="100vw" />
      <Image className="manga-rooftop-sentinel" src="/images/ember-lit-rooftop-sentinel.png" alt="A shadowed character in a long coat overlooking a dark city" fill priority sizes="100vw" />
      {!reduceMotion && (
        <motion.div className="manga-rooftop-city-plate" style={{ clipPath: cityClip }} aria-hidden="true">
          <Image src="/images/ember-lit-rooftop-city-plate.png" alt="" fill sizes="100vw" />
        </motion.div>
      )}
      {!reduceMotion && (
        <motion.figure className="manga-teleport-smoke" style={{ opacity: smokeOpacity, scale: smokeScale }} aria-hidden="true">
          <Image src="/images/summoning-army-smoke.png" alt="" fill sizes="(max-width: 720px) 85vw, 52vw" />
        </motion.figure>
      )}
      {!reduceMotion && <motion.span className="manga-teleport-rift" style={{ opacity: riftOpacity, scale: riftScale }} aria-hidden="true" />}
      <span className="manga-rooftop-fog" aria-hidden="true" />
      <span className="manga-rooftop-particles" aria-hidden="true" />
    </figure>
  );
}
