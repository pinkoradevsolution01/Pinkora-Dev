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
      uv.x = (uv.x - .5) * (uContainerAspect / imageAspect) + .5;
    }
    return uv;
  }

  void main() {
    vec2 uv = coverUv(vUv);
    // The source is a transparent coat-only layer. The waist remains fixed;
    // the displacement increases only through the free lower fabric.
    float attachment = smoothstep(.53, .78, uv.y);
    float flutter = sin(uv.y * 25.0 + uTime * .58) + .38 * sin(uv.y * 13.0 - uTime * .31 + uv.x * 8.0);
    float offset = flutter * .007 * attachment;
    vec4 coat = texture2D(uCoat, uv + vec2(offset, 0.0));
    gl_FragColor = vec4(coat.rgb, coat.a * .84);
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
