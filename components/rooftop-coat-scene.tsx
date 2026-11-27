'use client';

import { useTexture } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

type SceneProps = { paused: boolean };

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uContainerAspect;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv) {
    const float imageAspect = 1.7777778;
    if (uContainerAspect > imageAspect) {
      uv.y = (uv.y - .5) * (imageAspect / uContainerAspect) + .5;
    } else {
      uv.x = (uv.x - .5) * (uContainerAspect / imageAspect) + .5;
    }
    return uv;
  }

  void main() {
    vec2 uv = coverUv(vUv);
    // Feathered lower-right mask: only the free coat tails receive motion.
    float lowerCoat = smoothstep(.52, .67, uv.y) * smoothstep(.54, .69, uv.x);
    float rightLimit = 1.0 - smoothstep(.94, 1.0, uv.x);
    float lowerLimit = 1.0 - smoothstep(.94, 1.0, uv.y);
    float diagonalEdge = smoothstep(.45, .72, uv.y - (uv.x - .62) * .25);
    float mask = lowerCoat * rightLimit * lowerLimit * diagonalEdge;
    float attachment = smoothstep(.58, .76, uv.y);
    float flutter = sin(uv.y * 26.0 + uTime * .64) + .42 * sin(uv.y * 14.0 - uTime * .37 + uv.x * 7.0);
    float offset = flutter * .0065 * attachment * mask;
    vec4 color = texture2D(uTexture, uv + vec2(offset, 0.0));
    gl_FragColor = vec4(color.rgb, mask * attachment * .42);
  }
`;

function CoatOverlay() {
  const texture = useTexture('/images/ember-lit-rooftop-sentinel.png');
  const { viewport, size } = useThree();
  const material = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTexture: { value: texture },
      uTime: { value: 0 },
      uContainerAspect: { value: 1 },
    },
    vertexShader,
    fragmentShader,
  }), [texture]);

  useEffect(() => () => material.dispose(), [material]);
  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uContainerAspect.value = size.width / size.height;
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <primitive attach="material" object={material} />
    </mesh>
  );
}

export default function RooftopCoatScene({ paused }: SceneProps) {
  return (
    <Canvas className="manga-rooftop-canvas" orthographic camera={{ position: [0, 0, 1], zoom: 1 }} dpr={[1, 1.35]} frameloop={paused ? 'never' : 'always'} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
      <CoatOverlay />
    </Canvas>
  );
}
