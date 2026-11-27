'use client';

import { Float, Sparkles, useTexture } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

type SceneProps = { paused: boolean };

function EmblemLayers() {
  const group = useRef<THREE.Group>(null);
  const texture = useTexture('/images/jverse-ai.png');

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.12, 3.4, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.16, 3.4, delta);
    group.current.rotation.z += delta * 0.045;
  });

  return (
    <group ref={group} rotation={[-0.05, -0.2, -0.03]}>
      <Float speed={0.72} rotationIntensity={0.14} floatIntensity={0.28}>
        <mesh position={[0.08, -0.08, -0.18]} scale={[2.9, 2.9, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial color="#ff6a1f" transparent opacity={0.22} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0.03]} scale={[2.72, 2.72, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} />
        </mesh>
      </Float>
      <pointLight color="#ff9a3d" intensity={3.2} distance={5} position={[1.5, 1.2, 2]} />
      <pointLight color="#1a4caa" intensity={1.2} distance={4} position={[-1.8, -1, 1]} />
    </group>
  );
}

function FloatingFragments() {
  const fragments = [[-1.6, 1.16, 0.15], [1.65, 0.75, 0.2], [-1.86, -0.88, 0.1], [1.55, -1.1, 0.15], [0.12, 1.5, 0.18]] as const;
  return (
    <>
      {fragments.map((position, index) => (
        <Float key={index} speed={0.46 + index * 0.08} rotationIntensity={0.68} floatIntensity={0.42}>
          <mesh position={position} rotation={[index, index * 0.4, index * 0.2]}>
            <tetrahedronGeometry args={[0.075 + (index % 2) * 0.025, 0]} />
            <meshStandardMaterial color={index % 2 ? '#ff254b' : '#ff6a1f'} emissive="#0d2b68" emissiveIntensity={0.7} metalness={0.86} roughness={0.24} />
          </mesh>
        </Float>
      ))}
      <Sparkles count={18} scale={[4.2, 3.5, 1]} size={1.6} speed={0.12} color="#ffd3a1" />
    </>
  );
}

export default function JVHeroScene({ paused }: SceneProps) {
  return (
    <Canvas className="manga-hero-canvas" camera={{ position: [0, 0, 4.1], fov: 38 }} dpr={[1, 1.5]} frameloop={paused ? 'never' : 'always'} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
      <ambientLight intensity={1.2} />
      <EmblemLayers />
      <FloatingFragments />
    </Canvas>
  );
}
