'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import type { MotionValue } from 'framer-motion';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

type SceneProps = { progress: MotionValue<number>; paused: boolean };

function ease(value: number) {
  return THREE.MathUtils.smoothstep(value, 0, 1);
}

function SummoningWorld({ progress }: { progress: MotionValue<number> }) {
  const smoke = useRef<THREE.Group>(null);
  const haze = useRef<THREE.MeshBasicMaterial>(null);
  const fragments = useRef<THREE.Points>(null);
  const fragmentMaterial = useMemo(
    () => new THREE.PointsMaterial({ color: '#ff6a1f', size: .035, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }),
    [],
  );
  const fragmentGeometry = useMemo(
    () => {
      const count = 1200;
      const positions = new Float32Array(count * 3);
      for (let index = 0; index < count; index += 1) {
        const angle = index * 2.399963;
        const spread = ((index * 37) % 101) / 100;
        const radius = .5 + spread * 4.5;
        positions[index * 3] = Math.cos(angle) * radius;
        positions[index * 3 + 1] = -1.1 + ((index * 53) % 100) / 100 * 2.8;
        positions[index * 3 + 2] = Math.sin(angle) * radius * .25;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      return geometry;
    },
    [],
  );

  useEffect(() => () => {
    fragmentGeometry.dispose();
    fragmentMaterial.dispose();
  }, [fragmentGeometry, fragmentMaterial]);

  useFrame(({ clock }) => {
    const sectionProgress = progress.get();
    const gather = ease((sectionProgress - .25) / .18);
    const formation = ease((sectionProgress - .40) / .40);
    const intensity = gather * (1 - ease((sectionProgress - .96) / .04));
    if (smoke.current) {
      smoke.current.rotation.z = clock.elapsedTime * .022;
      smoke.current.rotation.y = Math.sin(clock.elapsedTime * .12) * .13;
      smoke.current.position.y = -1.05 + Math.sin(clock.elapsedTime * .3) * .06;
      smoke.current.scale.setScalar(.92 + intensity * .18);
    }
    if (haze.current) haze.current.opacity = intensity * .16;
    if (fragments.current) {
      fragments.current.rotation.z = -clock.elapsedTime * (.07 + formation * .07);
      fragments.current.rotation.y = clock.elapsedTime * .035;
      fragments.current.scale.setScalar(.7 + formation * .33);
      fragments.current.position.y = -.45 + Math.sin(clock.elapsedTime * .45) * .08;
    }
    fragmentMaterial.opacity = intensity * .58;
  });

  return (
    <>
      <ambientLight intensity={.22} />
      <pointLight color="#ff6a1f" intensity={6} distance={8} position={[0, .55, 3]} />
      <pointLight color="#ff254b" intensity={2.5} distance={7} position={[-2.4, .4, 2]} />
      <group ref={smoke}>
        <mesh scale={[4.6, 1.12, 1]}>
          <sphereGeometry args={[1, 30, 20]} />
          <meshBasicMaterial ref={haze} color="#766d76" transparent opacity={0} depthWrite={false} />
        </mesh>
        <mesh position={[-1.8, .15, 0]} scale={[2.1, .7, 1]}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color="#382522" transparent opacity={.08} depthWrite={false} /></mesh>
        <mesh position={[2.25, -.12, .1]} scale={[2.35, .68, 1]}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color="#281b20" transparent opacity={.08} depthWrite={false} /></mesh>
      </group>
      <points ref={fragments} geometry={fragmentGeometry} material={fragmentMaterial} />
    </>
  );
}

export default function SummoningScene({ progress, paused }: SceneProps) {
  return (
    <Canvas className="manga-summoning-canvas" camera={{ position: [0, .2, 8], fov: 48 }} dpr={[1, 1.25]} frameloop={paused ? 'never' : 'always'} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
      <SummoningWorld progress={progress} />
    </Canvas>
  );
}
