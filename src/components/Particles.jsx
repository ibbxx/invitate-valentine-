/**
 * Particles.jsx
 *
 * Floating pollen / bokeh / light sprite particles.
 * Uses buffer geometry + custom shader material for soft circular dots
 * with additive blending and glow. No more square particles!
 *
 * Intensity increases with scroll progress to simulate
 * the garden "awakening."
 */

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from './scrollStore'

// Custom soft-circle shader material
const particleVertexShader = `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uScroll;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    vec3 pos = position;

    // Gentle upward drift
    pos.y += uTime * 0.04;
    // Wrap vertically
    pos.y = mod(pos.y + 12.0, 24.0) - 12.0;

    // Horizontal sway
    pos.x += sin(uTime * 0.3 + aPhase * 6.28) * 0.4;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    // Size attenuation + scroll-based size increase
    float baseSize = aSize * (200.0 / -mvPos.z);
    gl_PointSize = baseSize * (0.4 + uScroll * 0.8);

    // Alpha based on scroll and distance
    vAlpha = (0.15 + uScroll * 0.65) * smoothstep(0.0, 4.0, -mvPos.z);
    vPhase = aPhase;
  }
`

const particleFragmentShader = `
  varying float vAlpha;
  varying float vPhase;
  uniform float uTime;

  // Heart SDF — returns distance to heart shape
  float heartSDF(vec2 p) {
    p.x = abs(p.x);
    float d = length(p - vec2(0.25, 0.4)) - 0.25;
    d = min(d, dot(p - vec2(0.0, -0.15), normalize(vec2(1.0, 0.6))));
    return d;
  }

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha;
    vec3 color;

    // 40% of particles render as hearts (based on phase)
    if (vPhase > 0.6) {
      // Heart shape
      vec2 hp = (gl_PointCoord - 0.5) * 2.2;
      hp.y = -hp.y + 0.2;
      float hx = hp.x;
      float hy = hp.y;
      float heart = hx*hx + pow(hy - sqrt(abs(hx)), 2.0);
      if (heart > 0.6) discard;
      float edge = 1.0 - smoothstep(0.2, 0.6, heart);
      alpha = edge * vAlpha * 1.2;
      // Rose / pink / blush tones for hearts
      float roseTint = sin(vPhase * 12.0 + uTime * 0.3) * 0.5 + 0.5;
      color = mix(
        vec3(0.91, 0.627, 0.749),   // rose
        vec3(0.973, 0.784, 0.863)   // blush
      , roseTint);
    } else {
      // Original soft circle
      if (d > 0.5) discard;
      float circle = 1.0 - smoothstep(0.0, 0.5, d);
      float glow = exp(-d * 4.0) * 0.6;
      alpha = (circle + glow) * vAlpha;

      // Warm color variation: cream → petal pink → lavender
      float tint = sin(vPhase * 6.28 + uTime * 0.2) * 0.5 + 0.5;
      color = mix(
        vec3(0.996, 0.961, 0.906),  // cream
        vec3(0.941, 0.784, 0.859)   // petal pink
      , tint * 0.5);

      // Lavender streak for variety
      float lavTint = step(0.4, vPhase) * (1.0 - step(0.6, vPhase));
      color = mix(color, vec3(0.722, 0.663, 0.875), lavTint * 0.4);
    }

    // Warm gold sparkle for some particles
    float sparkle = step(0.85, sin(uTime * 2.0 + vPhase * 50.0)) * 0.3;
    color += vec3(0.94, 0.79, 0.53) * sparkle;

    gl_FragColor = vec4(color, alpha);
  }
`

export default function Particles({ count = 300 }) {
  const pointsRef = useRef()

  const { positions, sizes, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const sz = new Float32Array(count)
    const ph = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22    // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24    // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2 // z (slightly behind)

      sz[i] = 2 + Math.random() * 6 // pixel size (adjusted by shader)
      ph[i] = Math.random()          // random phase for variation
    }
    return { positions: pos, sizes: sz, phases: ph }
  }, [count])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uScroll: { value: 0 },
  }), [])

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uScroll.value = scrollState.progress
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" array={sizes} count={count} itemSize={1} />
        <bufferAttribute attach="attributes-aPhase" array={phases} count={count} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
