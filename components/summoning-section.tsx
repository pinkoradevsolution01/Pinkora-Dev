'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SummoningAssassinVideo } from '@/components/summoning-assassin-video';
import { SummoningStackFrame } from '@/components/summoning-stack-frame';

const SummoningJVParticles = dynamic(
  () => import('@/components/summoning-jv-particles').then((module) => module.SummoningJVParticles),
  { ssr: false },
);

export function SummoningSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { amount: .01 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const smoothedProgress = useSpring(scrollYProgress, { stiffness: 30, damping: 26, mass: 1.35, restDelta: .001 });
  const sequenceProgress = reduceMotion ? scrollYProgress : smoothedProgress;
  const stuntProgress = useMotionValue(0);
  const eyeOpacity = useTransform(sequenceProgress, [.07, .13, .28, .43, .51], [0, 0, 1, .92, 0]);
  const eyeScale = useTransform(sequenceProgress, [.07, .28, .51], [1.08, 1, 1.02]);
  const ascendOpacity = useTransform(sequenceProgress, [.25, .33, .38, .45, .52], [0, 0, 1, 1, 0]);
  const ascendY = useTransform(sequenceProgress, [.25, .38, .52], [20, 0, -18]);
  const armySmokeOpacity = useTransform(sequenceProgress, [.45, .52, .61, .94, .98], [0, .74, .94, .94, 0]);
  const smokeTopClip = useTransform(stuntProgress, [0, .70, .76], ['polygon(0 0, 100% 0, 100% 100%, 0 100%)', 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', 'polygon(0 0, 100% 0, 100% 10%, 0 84%)']);
  const smokeBottomClip = useTransform(stuntProgress, [0, .70, .76], ['polygon(0 0, 100% 0, 100% 100%, 0 100%)', 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', 'polygon(0 84%, 100% 10%, 100% 100%, 0 100%)']);
  const smokeTopX = useTransform(stuntProgress, [.70, 1], [0, 174]);
  const smokeTopY = useTransform(stuntProgress, [.70, 1], [0, -54]);
  const smokeBottomX = useTransform(stuntProgress, [.70, 1], [0, -174]);
  const smokeBottomY = useTransform(stuntProgress, [.70, 1], [0, 54]);
  const smokeHalfOpacity = useTransform(stuntProgress, [.70, .85, 1], [1, .93, 0]);
  const slashEnergyOpacity = useTransform(stuntProgress, [.66, .74, .91, 1], [0, 1, .62, 0]);
  const slashEnergyScale = useTransform(stuntProgress, [.66, .76, 1], [.72, 1.08, 1.22]);

  return (
    <section ref={sectionRef} className="manga-summoning" aria-labelledby="summoning-title">
      <div className="manga-summoning-stage">
        <motion.figure className="manga-summoning-eye" aria-hidden="true" style={reduceMotion ? undefined : { opacity: eyeOpacity, scale: eyeScale }}>
          <Image src="/images/summoning-ember-eye.png" alt="" fill sizes="100vw" priority />
        </motion.figure>
        <SummoningStackFrame progress={sequenceProgress} reduced={Boolean(reduceMotion)} />
        <motion.figure className="manga-army-smoke" aria-hidden="true" style={reduceMotion ? undefined : { opacity: armySmokeOpacity }}>
          <motion.span className="manga-army-smoke-half manga-army-smoke-half--top" style={reduceMotion ? undefined : { clipPath: smokeTopClip, x: smokeTopX, y: smokeTopY, opacity: smokeHalfOpacity }}>
            <Image src="/images/summoning-army-smoke.png" alt="" fill sizes="100vw" />
          </motion.span>
          <motion.span className="manga-army-smoke-half manga-army-smoke-half--bottom" style={reduceMotion ? undefined : { clipPath: smokeBottomClip, x: smokeBottomX, y: smokeBottomY, opacity: smokeHalfOpacity }}>
            <Image src="/images/summoning-army-smoke.png" alt="" fill sizes="100vw" />
          </motion.span>
        </motion.figure>
        <motion.span className="manga-army-slash-energy" aria-hidden="true" style={reduceMotion ? undefined : { opacity: slashEnergyOpacity, scale: slashEnergyScale }} />
        <SummoningAssassinVideo progress={sequenceProgress} stuntProgress={stuntProgress} reduced={Boolean(reduceMotion)} />
        {reduceMotion ? (
          <figure className="manga-jv-particle-fallback" aria-hidden="true"><Image src="/darkmode-logo.png" alt="" fill sizes="min(78vw, 720px)" /></figure>
        ) : (
          <SummoningJVParticles progress={sequenceProgress} paused={!isInView} />
        )}
        <div className="manga-summoning-copy">
          <motion.p className="manga-kicker" style={reduceMotion ? undefined : { opacity: ascendOpacity }}>Interlude // the eye opens</motion.p>
          <motion.h2 id="summoning-title" style={reduceMotion ? undefined : { opacity: ascendOpacity, y: ascendY }}>Ascend</motion.h2>
          <p className="sr-only">A scroll-controlled JVerse formation. Technology stack bands frame an ember eye, then ASCEND appears. Smoke reveals a scroll-controlled React assassin stunt and slash before yellow particles gather into the JVerse logo. Scrolling upward reverses the sequence.</p>
        </div>
      </div>
    </section>
  );
}
