'use client';

import Image from 'next/image';
import { motion, useTransform, type MotionValue } from 'framer-motion';

type Soldier = {
  name: string;
  src: string;
  className: string;
  start: number;
};

const soldiers: Soldier[] = [
  { name: 'Node.js shadow mage', src: '/images/summoning-nodejs-mage.png', className: 'soldier-mage', start: .87 },
  { name: 'Flutter shadow spearman', src: '/images/summoning-flutter-spearman.png', className: 'soldier-spearman', start: .895 },
  { name: 'Supabase shadow guardian', src: '/images/summoning-supabase-guardian.png', className: 'soldier-guardian', start: .92 },
  { name: 'Next.js shadow knight', src: '/images/summoning-nextjs-knight.png', className: 'soldier-knight', start: .945 },
  { name: 'React shadow assassin', src: '/images/summoning-react-assassin.png', className: 'soldier-assassin', start: .97 },
];

function SoldierFigure({ soldier, progress }: { soldier: Soldier; progress: MotionValue<number> }) {
  const appearStart = soldier.start - .045;
  const settle = Math.min(soldier.start + .06, .99);
  const opacity = useTransform(progress, [appearStart, soldier.start, settle, 1], [0, 0, 1, 1]);
  const scale = useTransform(progress, [appearStart, soldier.start, settle, 1], [.58, .58, 1.04, 1]);
  const y = useTransform(progress, [appearStart, soldier.start, settle, 1], [86, 86, 0, 0]);
  const clipPath = useTransform(progress, [appearStart, soldier.start, settle, 1], ['inset(100% 0% 0% 0%)', 'inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']);

  return (
    <motion.figure className={`manga-summoning-soldier ${soldier.className}`} style={{ opacity, scale, y, clipPath }}>
      <Image src={soldier.src} alt="" fill sizes="(max-width: 720px) 36vw, 24vw" />
    </motion.figure>
  );
}

export function SummoningArmy({ progress, reduced }: { progress: MotionValue<number>; reduced: boolean }) {
  return (
    <div className={`manga-summoning-army${reduced ? ' is-static' : ''}`} aria-hidden="true">
      {soldiers.map((soldier) => reduced
        ? <figure key={soldier.name} className={`manga-summoning-soldier ${soldier.className}`}><Image src={soldier.src} alt="" fill sizes="(max-width: 720px) 36vw, 24vw" /></figure>
        : <SoldierFigure key={soldier.name} soldier={soldier} progress={progress} />,
      )}
    </div>
  );
}
