'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SummoningArmy } from '@/components/summoning-army';
import { SummoningStackFrame } from '@/components/summoning-stack-frame';

export function SummoningSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const smoothedProgress = useSpring(scrollYProgress, { stiffness: 30, damping: 26, mass: 1.35, restDelta: .001 });
  const sequenceProgress = reduceMotion ? scrollYProgress : smoothedProgress;
  const eyeOpacity = useTransform(sequenceProgress, [.07, .13, .28, .43, .51], [0, 0, 1, .92, 0]);
  const eyeScale = useTransform(sequenceProgress, [.07, .28, .51], [1.08, 1, 1.02]);
  const ascendOpacity = useTransform(sequenceProgress, [.25, .33, .38, .45, .52], [0, 0, 1, 1, 0]);
  const ascendY = useTransform(sequenceProgress, [.25, .38, .52], [20, 0, -18]);
  const armySmokeOpacity = useTransform(sequenceProgress, [.54, .65, .74, .90, 1], [0, .94, .84, .22, 0]);

  return (
    <section ref={sectionRef} className="manga-summoning" aria-labelledby="summoning-title">
      <div className="manga-summoning-stage">
        <motion.figure className="manga-summoning-eye" aria-hidden="true" style={reduceMotion ? undefined : { opacity: eyeOpacity, scale: eyeScale }}>
          <Image src="/images/summoning-ember-eye.png" alt="" fill sizes="100vw" priority />
        </motion.figure>
        <SummoningStackFrame progress={sequenceProgress} reduced={Boolean(reduceMotion)} />
        <motion.figure className="manga-army-smoke" aria-hidden="true" style={reduceMotion ? undefined : { opacity: armySmokeOpacity }}>
          <Image src="/images/summoning-army-smoke.png" alt="" fill sizes="100vw" />
        </motion.figure>
        <SummoningArmy progress={sequenceProgress} reduced={Boolean(reduceMotion)} />
        <div className="manga-summoning-copy">
          <motion.p className="manga-kicker" style={reduceMotion ? undefined : { opacity: ascendOpacity }}>Interlude // the eye opens</motion.p>
          <motion.h2 id="summoning-title" style={reduceMotion ? undefined : { opacity: ascendOpacity, y: ascendY }}>Ascend</motion.h2>
          <p className="sr-only">A scroll-controlled shadow formation. Technology stack bands frame an ember eye, then ASCEND appears. Realistic smoke and ember particles reveal a formation of five shadow soldiers. Scrolling upward reverses the sequence.</p>
        </div>
      </div>
    </section>
  );
}
