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
  uniform sampler2D uCoat;
  uniform float uTime;
  uniform float uContainerAspect;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv) {
    const float imageAspect = 1.7777778;
    if (uContainerAspect > imageAspect) {
      uv.y = (uv.y - .5) * (imageAspect / uContainerAspect) + .5;
    } else {
      float visibleWidth = uContainerAspect / imageAspect;
      // Matches the hero image's object-position: 68% center exactly.
      uv.x = uv.x * visibleWidth + (1.0 - visibleWidth) * .68;
    }
    return uv;
  }

  void main() {
    vec2 uv = coverUv(vUv);
    // Three.js texture UVs are vertically inverted relative to the hero image.
    // Use screen-space UVs for the mask, but keep texture sampling unchanged.
    vec2 maskUv = vec2(uv.x, 1.0 - uv.y);
    // The supplied source contains only the gown. Give all gown fabric a
    // gentle flow, beginning below its shoulder/body attachment and building
    // toward the free lower tails; the body and feet stay in the base image.
    float attachment = smoothstep(.34, .78, maskUv.y);
    float longWave = sin(maskUv.y * 15.0 + uTime * .52);
    float fineWave = sin(maskUv.y * 38.0 - uTime * .27 + maskUv.x * 10.0);
    float crossWave = sin(maskUv.x * 19.0 + maskUv.y * 10.0 + uTime * .34);
    // Differential motion bends the cloth instead of translating the whole layer.
    vec2 flow = vec2((longWave * .011 + fineWave * .005) * attachment, (crossWave * .0026) * attachment);
    vec4 movingCoat = texture2D(uCoat, uv + flow);
    gl_FragColor = vec4(movingCoat.rgb, movingCoat.a * attachment * .82);
  }
`;

function CoatOverlay() {
  const coat = useTexture('/images/ember-lit-rooftop-coat-overlay.png');
  const { viewport, size } = useThree();
  const material = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uCoat: { value: coat },
      uTime: { value: 0 },
      uContainerAspect: { value: 1 },
    },
    vertexShader,
    fragmentShader,
  }), [coat]);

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
