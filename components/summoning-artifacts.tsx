'use client';

import Image from 'next/image';
import { motion, useTransform, type MotionValue } from 'framer-motion';

type Artifact = {
  name: string;
  src: string;
  className: string;
  start: number;
  end: number;
  drift: number;
};

const artifacts: Artifact[] = [
  { name: 'Fractured obsidian cube', src: '/images/summoning-obsidian-cube.png', className: 'artifact-cube', start: .50, end: .59, drift: 14 },
  { name: 'Fractured eclipse ring', src: '/images/summoning-eclipse-ring.png', className: 'artifact-ring', start: .60, end: .69, drift: -16 },
  { name: 'Shadow orb', src: '/images/summoning-shadow-orb.png', className: 'artifact-orb', start: .70, end: .79, drift: 12 },
  { name: 'Levitating obsidian shard cluster', src: '/images/summoning-shard-cluster.png', className: 'artifact-shards', start: .80, end: .89, drift: -14 },
];

function FormingArtifact({ artifact, progress }: { artifact: Artifact; progress: MotionValue<number> }) {
  const appearStart = artifact.start - .06;
  // Keep every keyframe offset ordered. WAAPI rejects sequences where the
  // formation completes after the artifact's assigned scroll window.
  const formationEnd = Math.min(artifact.start + .055, artifact.end - .018);
  const exitStart = artifact.end - .018;
  const opacity = useTransform(progress, [appearStart, artifact.start, formationEnd, exitStart, artifact.end], [0, 0, 1, 1, 0]);
  const scale = useTransform(progress, [appearStart, artifact.start, formationEnd, exitStart, artifact.end], [.48, .48, 1.025, 1, .88]);
  const y = useTransform(progress, [appearStart, artifact.start, formationEnd, exitStart, artifact.end], [58, 58, 0, -4, -18]);
  const rotate = useTransform(progress, [appearStart, formationEnd, exitStart, artifact.end], [artifact.drift, 0, -artifact.drift * .65, -artifact.drift]);
  const clipPath = useTransform(progress, [appearStart, artifact.start, formationEnd, exitStart, artifact.end], ['inset(48% 48% 48% 48%)', 'inset(48% 48% 48% 48%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(24% 24% 24% 24%)']);

  return (
    <motion.figure className={`manga-summoning-artifact ${artifact.className}`} style={{ opacity, scale, y, rotate, clipPath }}>
      <Image src={artifact.src} alt="" fill sizes="(max-width: 720px) 72vw, 48vw" priority={artifact.start < .5} />
    </motion.figure>
  );
}

export function SummoningArtifacts({ progress, reduced }: { progress: MotionValue<number>; reduced: boolean }) {
  if (reduced) {
    return (
      <div className="manga-summoning-artifacts is-static" aria-hidden="true">
        {artifacts.map((artifact) => (
          <figure key={artifact.name} className={`manga-summoning-artifact ${artifact.className}`}>
            <Image src={artifact.src} alt="" fill sizes="(max-width: 720px) 72vw, 48vw" priority={artifact.start < .5} />
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div className="manga-summoning-artifacts" aria-hidden="true">
      {artifacts.map((artifact) => <FormingArtifact key={artifact.name} artifact={artifact} progress={progress} />)}
    </div>
  );
}
