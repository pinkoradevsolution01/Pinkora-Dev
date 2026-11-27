'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const RooftopCoatScene = dynamic(() => import('@/components/rooftop-coat-scene'), { ssr: false });

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}

export function RooftopHeroArt() {
  const artRef = useRef<HTMLElement>(null);
  const [canAnimate, setCanAnimate] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const compactOrConstrained = window.matchMedia('(max-width: 720px)').matches || navigator.hardwareConcurrency <= 2;
    if (reduceMotion || compactOrConstrained || !supportsWebGL()) return;

    setCanAnimate(true);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    const element = artRef.current;
    if (element) observer.observe(element);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);

  return (
    <figure ref={artRef} className="manga-rooftop" aria-label="Shadowed rooftop sentinel overlooking a city at night">
      <Image src="/images/ember-lit-rooftop-sentinel.png" alt="A shadowed character in a long coat overlooking a dark city" fill priority sizes="100vw" />
      {canAnimate && <RooftopCoatScene paused={!inView || !pageVisible} />}
      <span className="manga-rooftop-fog" aria-hidden="true" />
      <span className="manga-rooftop-particles" aria-hidden="true" />
    </figure>
  );
}
