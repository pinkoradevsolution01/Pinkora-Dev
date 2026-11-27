'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import type { MotionValue } from 'framer-motion';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

type ParticleSceneProps = {
  progress: MotionValue<number>;
  paused: boolean;
};

type ParticleData = {
  count: number;
  start: Float32Array;
  target: Float32Array;
  positions: Float32Array;
};

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const smooth = (value: number) => value * value * (3 - 2 * value);

function seeded(index: number, offset: number) {
  const value = Math.sin(index * 12.9898 + offset * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function createParticleData(image: CanvasImageSource, count: number): ParticleData {
  const canvas = document.createElement('canvas');
  const width = 180;
  const height = 180;
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Canvas context is unavailable.');

  context.clearRect(0, 0, width, height);
  context.drawImage(image, 0, 0, width, height);
  const pixels = context.getImageData(0, 0, width, height).data;
  const candidates: Array<[number, number]> = [];

  for (let y = 1; y < height - 1; y += 2) {
    for (let x = 1; x < width - 1; x += 2) {
      const alpha = pixels[(y * width + x) * 4 + 3];
      if (alpha > 72) candidates.push([x, y]);
    }
  }

  const safeCandidates = candidates.length ? candidates : [[width / 2, height / 2]] as Array<[number, number]>;
  const start = new Float32Array(count * 3);
  const target = new Float32Array(count * 3);
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const point = safeCandidates[Math.floor(seeded(index, 1) * safeCandidates.length)];
    const targetX = (point[0] / width - .5) * 5.35;
    const targetY = (.5 - point[1] / height) * 5.35;
    const radius = 2.2 + seeded(index, 2) * 4.1;
    const angle = seeded(index, 3) * Math.PI * 2;
    const startX = Math.cos(angle) * radius;
    const startY = Math.sin(angle) * radius * .7;
    const offset = index * 3;

    start[offset] = startX;
    start[offset + 1] = startY;
    start[offset + 2] = (seeded(index, 4) - .5) * 1.6;
    target[offset] = targetX;
    target[offset + 1] = targetY;
    target[offset + 2] = (seeded(index, 5) - .5) * .08;
    positions[offset] = startX;
    positions[offset + 1] = startY;
    positions[offset + 2] = start[offset + 2];
  }

  return { count, start, target, positions };
}

function LightningBranches({ progress }: { progress: MotionValue<number> }) {
  const geometry = useMemo(() => {
    const coordinates: number[] = [];
    for (let branch = 0; branch < 8; branch += 1) {
      const side = branch % 2 ? 1 : -1;
      const baseY = -1.9 + (branch % 4) * 1.22;
      let x = side * 2.25;
      let y = baseY;
      for (let step = 0; step < 4; step += 1) {
        const nextX = x + side * (.24 + seeded(branch * 4 + step, 8) * .34);
        const nextY = y + (seeded(branch * 4 + step, 9) - .5) * .52;
        coordinates.push(x, y, .04, nextX, nextY, .04);
        x = nextX;
        y = nextY;
      }
    }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(coordinates, 3));
  }, []);
  const material = useMemo(() => new THREE.LineBasicMaterial({ color: '#ff6a1f', transparent: true, opacity: 0, blending: THREE.AdditiveBlending }), []);
  const materialRef = useRef(material);

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame(({ clock }) => {
    const chapter = clamp((progress.get() - .835) / .165);
    const gathering = smooth(clamp((chapter - .2) / .2));
    const settled = smooth(clamp((chapter - .8) / .2));
    materialRef.current.opacity = gathering * .68 * (1 - settled * .45) + settled * (.12 + Math.sin(clock.elapsedTime * .75) * .025);
  });

  return <lineSegments geometry={geometry} material={material} />;
}

function JVParticleCloud({ progress, count }: { progress: MotionValue<number>; count: number }) {
  const texture = useTexture('/darkmode-logo.png');
  const points = useRef<THREE.Points>(null);
  const data = useMemo(() => createParticleData(texture.image as CanvasImageSource, count), [count, texture.image]);
  const geometry = useMemo(() => new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(data.positions, 3)), [data]);
  const material = useMemo(() => new THREE.PointsMaterial({ color: '#ff6a1f', size: .045, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }), []);

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame(({ clock }) => {
    const chapter = clamp((progress.get() - .835) / .165);
    const gather = smooth(clamp((chapter - .2) / .2));
    const formation = smooth(clamp((chapter - .4) / .4));
    const positions = geometry.getAttribute('position') as THREE.BufferAttribute;
    const turbulence = (1 - formation) * (.24 + (1 - gather) * .28);

    for (let index = 0; index < data.count; index += 1) {
      const offset = index * 3;
      const driftX = Math.sin(clock.elapsedTime * (1.12 + seeded(index, 10)) + index * .14) * turbulence;
      const driftY = Math.cos(clock.elapsedTime * (.82 + seeded(index, 11)) + index * .11) * turbulence;
      positions.array[offset] = THREE.MathUtils.lerp(data.start[offset] + driftX, data.target[offset], formation);
      positions.array[offset + 1] = THREE.MathUtils.lerp(data.start[offset + 1] + driftY, data.target[offset + 1], formation);
      positions.array[offset + 2] = THREE.MathUtils.lerp(data.start[offset + 2], data.target[offset + 2], formation);
    }

    positions.needsUpdate = true;
    material.opacity = .08 + gather * .35 + formation * .5;
    material.size = .034 + gather * .018;
    if (points.current) points.current.rotation.z = Math.sin(clock.elapsedTime * .18) * (1 - formation) * .06;
  });

  return (
    <>
      <points ref={points} geometry={geometry} material={material} />
      <LightningBranches progress={progress} />
    </>
  );
}

function JVParticleWorld({ progress, count }: { progress: MotionValue<number>; count: number }) {
  return (
    <>
      <ambientLight intensity={.22} />
      <pointLight color="#ff6a1f" intensity={4.2} distance={7} position={[0, 1.4, 3.5]} />
      <pointLight color="#ff3b30" intensity={1.15} distance={6} position={[-2.4, -1.2, 2.6]} />
      <JVParticleCloud progress={progress} count={count} />
    </>
  );
}

export function SummoningJVParticles({ progress, paused }: ParticleSceneProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);

  useEffect(() => {
    const compact = window.matchMedia('(max-width: 720px)');
    const syncCompact = () => setIsMobile(compact.matches);
    const syncVisibility = () => setDocumentVisible(!document.hidden);
    syncCompact();
    syncVisibility();
    compact.addEventListener('change', syncCompact);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      compact.removeEventListener('change', syncCompact);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  return (
    <Canvas className="manga-jv-particle-canvas" camera={{ position: [0, 0, 7.4], fov: 43 }} dpr={[1, isMobile ? 1.15 : 1.4]} frameloop={paused || !documentVisible ? 'never' : 'always'} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
      <Suspense fallback={null}>
        <JVParticleWorld progress={progress} count={isMobile ? 420 : 920} />
      </Suspense>
    </Canvas>
  );
}
