'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const JVHeroScene = dynamic(() => import('@/components/jv-hero-scene'), { ssr: false });

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}

export function HeroEmblem() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [canRender3D, setCanRender3D] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 820], [0, -22]);
  const rotate = useTransform(scrollY, [0, 820], [0, -1.2]);

  useEffect(() => {
    const compactOrConstrainedDevice = window.matchMedia('(max-width: 640px)').matches || navigator.hardwareConcurrency <= 2;
    if (reduceMotion || compactOrConstrainedDevice || !supportsWebGL()) return;
    setCanRender3D(true);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    const current = stageRef.current;
    if (current) observer.observe(current);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility); };
  }, [reduceMotion]);

  return (
    <motion.div ref={stageRef} className="manga-emblem-wrap manga-emblem-stage" style={reduceMotion ? undefined : { y, rotate }} aria-label="JVerse AI emblem">
      <Image src="/images/jverse-ai.png" alt="JVerse AI neon JV emblem" fill priority sizes="(max-width: 760px) 52vw, 360px" />
      {canRender3D && <JVHeroScene paused={!inView || !pageVisible} />}
    </motion.div>
  );
}
