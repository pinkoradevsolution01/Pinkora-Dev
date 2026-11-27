'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type MangaRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Keeps server-rendered content visible while adding a brief optional reveal. */
export function MangaReveal({ children, className = '', delay = 0 }: MangaRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`manga-reveal ${className}`.trim()}
      initial={false}
      whileInView={reduceMotion ? undefined : { opacity: [0.94, 1], y: [16, 0] }}
      transition={{ duration: 0.42, delay, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.18 }}
    >
      {children}
    </motion.div>
  );
}
