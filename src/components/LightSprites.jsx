/**
 * LightSprites.jsx — Original "light sprite" character orbs
 * Category: #13 Character Website Animations
 *
 * Glowing orbs with trails that guide the viewer's eye.
 * Uses Three.js points with a custom shader for soft glow + trails.
 * Driven by scroll progress — sprites appear in Scene 5-6 and intensify.
 */

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from './scrollStore'

const SPRITE_COUNT = 6

const spriteVert = `
  attribute float aSize;
  uniform float uTime;
  uniform float uScroll;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Sprites appear around scroll 0.5-0.7
    float vis = smoothstep(0.45, 0.55, uScroll) * (1.0 - smoothstep(0.85, 0.95, uScroll));

    // Orbit-like movement
    float angle = uTime * 0.4 + pos.x * 2.0;
    pos.x += sin(angle) * 1.5;
    pos.y += cos(angle * 0.7) * 0.8 + sin(uTime * 0.2) * 0.5;
    pos.z += sin(angle * 0.5) * 1.0;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aSize * (180.0 / -mvPos.z) * vis;
    vAlpha = vis * 0.9;
  }
`

const spriteFrag = `
  varying float vAlpha;
  uniform float uTime;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    // Soft orb with glow halo
    float core = 1.0 - smoothstep(0.0, 0.15, d);
    float glow = exp(-d * 5.0) * 0.7;
    float halo = exp(-d * 2.5) * 0.3;

    float alpha = (core + glow + halo) * vAlpha;

    // Cupid / Love theme colors: Rose Gold to Soft Pink
    float pulse = 0.85 + sin(uTime * 3.0) * 0.15;
    vec3 color = mix(
        vec3(1.0, 0.84, 0.89), // Light Pink
        vec3(0.91, 0.62, 0.74), // Rose
        sin(uTime * 1.5 + vAlpha * 5.0) * 0.5 + 0.5
    ) * pulse;

    // Golden Halo
    color += vec3(0.9, 0.7, 0.2) * halo * 1.5;

    gl_FragColor = vec4(color, alpha);
  }
`

export default function LightSprites() {
    const ref = useRef()

    const { positions, sizes } = useMemo(() => {
        const pos = new Float32Array(SPRITE_COUNT * 3)
        const sz = new Float32Array(SPRITE_COUNT)
        for (let i = 0; i < SPRITE_COUNT; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 8
            pos[i * 3 + 1] = Math.random() * 4 - 1
            pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2
            sz[i] = 8 + Math.random() * 12
        }
        return { positions: pos, sizes: sz }
    }, [])

    const uniforms = useMemo(() => ({
        uTime: { value: 0 },
        uScroll: { value: 0 },
    }), [])

    useFrame((state) => {
        uniforms.uTime.value = state.clock.elapsedTime
        uniforms.uScroll.value = scrollState.progress
    })

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" array={positions} count={SPRITE_COUNT} itemSize={3} />
                <bufferAttribute attach="attributes-aSize" array={sizes} count={SPRITE_COUNT} itemSize={1} />
            </bufferGeometry>
            <shaderMaterial
                uniforms={uniforms}
                vertexShader={spriteVert}
                fragmentShader={spriteFrag}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}
