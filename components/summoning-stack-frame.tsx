'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';

const webStack = ['Next.js', 'React', 'TypeScript', 'Supabase'];
const systemStack = ['Flutter', 'Node.js', 'PostgreSQL', 'Docker'];

function StackPaper({ position, tools, progress }: { position: 'top' | 'bottom'; tools: string[]; progress: MotionValue<number> }) {
  const isTop = position === 'top';
  const opacity = useTransform(progress, [0, 1], [1, 1]);
  // The line itself remains fixed; only its text moves with scroll.
  const textX = useTransform(progress, [0, .25, .5, .75, 1], [isTop ? 24 : -24, isTop ? 10 : -10, isTop ? -9 : 9, isTop ? -22 : 22, isTop ? -36 : 36]);

  return (
    <motion.aside className={`manga-stack-paper manga-stack-paper-${position}`} style={{ opacity }} aria-label={`${isTop ? 'Web' : 'Systems'} technology stack`}>
      <motion.div className="manga-stack-paper-content" style={{ x: textX }}>
        <p className="manga-stack-paper-label">{isTop ? 'Web stack // build' : 'Systems stack // ship'}</p>
        <ul>
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </motion.div>
    </motion.aside>
  );
}

export function SummoningStackFrame({ progress, reduced }: { progress: MotionValue<number>; reduced: boolean }) {
  if (reduced) {
    return (
      <div className="manga-stack-frame is-static">
        <aside className="manga-stack-paper manga-stack-paper-top" aria-label="Web technology stack"><div className="manga-stack-paper-content"><p className="manga-stack-paper-label">Web stack // build</p><ul>{webStack.map((tool) => <li key={tool}>{tool}</li>)}</ul></div></aside>
        <aside className="manga-stack-paper manga-stack-paper-bottom" aria-label="Systems technology stack"><div className="manga-stack-paper-content"><p className="manga-stack-paper-label">Systems stack // ship</p><ul>{systemStack.map((tool) => <li key={tool}>{tool}</li>)}</ul></div></aside>
      </div>
    );
  }

  return (
    <div className="manga-stack-frame">
      <StackPaper position="top" tools={webStack} progress={progress} />
      <StackPaper position="bottom" tools={systemStack} progress={progress} />
    </div>
  );
}
