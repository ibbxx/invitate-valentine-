/**
 * Experience.jsx — Three.js 3D scene
 * Categories: #1 Real-Time Rendering, #6 Ambient Background Motion,
 *             #18 Animated Gradients, #20 Background Animations
 *
 * Contains: SkyBackground shader, Flower bloom, Particles, LightSprites,
 * FallingPetals. All driven by scrollState.progress.
 */

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useApp } from '../context/AppContext'
import Flower from './Flower'
import Particles from './Particles'
import LightSprites from './LightSprites'
import FallingPetals from './FallingPetals'
import { scrollState } from './scrollStore'

/* ─── Sky Background Shader ─── */
function SkyBackground({ scrollRef }) {
    const meshRef = useRef()

    // Shader Logic:
    // We mix colors based on uScroll.
    // Added noise for clouds and a "bloom" vignette.

    const uniforms = useMemo(() => ({
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
    }), [])

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.material.uniforms.uTime.value = state.clock.elapsedTime
            // Lerp scroll for smoothness
            const target = scrollRef.current ? scrollRef.current.scroll.current : 0
            meshRef.current.material.uniforms.uScroll.value = THREE.MathUtils.lerp(
                meshRef.current.material.uniforms.uScroll.value,
                target,
                0.1
            )
        }
    })

    return (
        <mesh ref={meshRef} position={[0, 0, -25]} scale={[80, 80, 1]}>
            <planeGeometry args={[1, 1]} />
            <shaderMaterial
                uniforms={uniforms}
                depthWrite={false}
                vertexShader={`
                    varying vec2 vUv;
                    void main() {
                        vUv = uv;
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                    }
                `}
                fragmentShader={`
                    uniform float uTime;
                    uniform float uScroll;
                    varying vec2 vUv;

                    // Simplex noise for clouds
                    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
                    float snoise(vec2 v) {
                        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
                        vec2 i  = floor(v + dot(v, C.yy) );
                        vec2 x0 = v -   i + dot(i, C.xx);
                        vec2 i1;
                        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
                        vec4 x12 = x0.xyxy + C.xxzz;
                        x12.xy -= i1;
                        i = mod289(i);
                        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
                        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
                        m = m*m ;
                        m = m*m ;
                        vec3 x = 2.0 * fract(p * C.www) - 1.0;
                        vec3 h = abs(x) - 0.5;
                        vec3 ox = floor(x + 0.5);
                        vec3 a0 = x - ox;
                        m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
                        vec3 g;
                        g.x  = a0.x  * x0.x  + h.x  * x0.y;
                        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
                        return 130.0 * dot(m, g);
                    }

                    void main() {
                        vec2 uv = vUv;
                        
                        // Cloud movement
                        float noise = snoise(uv * 3.0 + uTime * 0.1);
                        
                        // Color Palettes
                        vec3 c1 = vec3(0.05, 0.08, 0.2); // Night
                        vec3 c2 = vec3(0.3, 0.05, 0.1);  // Romantic Red
                        vec3 c3 = vec3(0.0, 0.2, 0.25);  // Teal Bloom
                        vec3 c4 = vec3(0.4, 0.3, 0.1);   // Gold Garden
                        vec3 c5 = vec3(0.2, 0.1, 0.3);   // Purple Tiles
                        vec3 c6 = vec3(0.1, 0.3, 0.1);   // Green
                        vec3 c7 = vec3(0.3, 0.05, 0.1);  // Crimson
                        vec3 c8 = vec3(0.5, 0.4, 0.1);   // Celebration
                        
                        vec3 baseCol = c1;
                        
                        // Smooth transition logic
                        float p = uScroll;
                        if (p < 0.125) baseCol = mix(c1, c2, smoothstep(0.1, 0.125, p));
                        else if (p < 0.25) baseCol = mix(c2, c3, smoothstep(0.225, 0.25, p));
                        else if (p < 0.375) baseCol = mix(c3, c4, smoothstep(0.35, 0.375, p));
                        else if (p < 0.5) baseCol = mix(c4, c5, smoothstep(0.475, 0.5, p));
                        else if (p < 0.625) baseCol = mix(c5, c6, smoothstep(0.6, 0.625, p));
                        else if (p < 0.75) baseCol = mix(c6, c7, smoothstep(0.725, 0.75, p));
                        else baseCol = mix(c7, c8, smoothstep(0.875, 1.0, p));

                        // Mix noise for cloudy texture
                        vec3 finalCol = mix(baseCol * 0.8, baseCol * 1.2, noise * 0.3 + 0.5);
                        
                        // Vignette (bloom shape)
                        float dist = distance(uv, vec2(0.5));
                        float vignette = smoothstep(0.6, 0.2, dist);
                        finalCol += vec3(0.1, 0.05, 0.1) * (1.0 - vignette); // Darker edges

                        gl_FragColor = vec4(finalCol, 1.0);
                    }
                `}
            />
        </mesh>
    )
}

import SceneAtmosphere from './SceneAtmosphere'

/* ─── Main Experience ─── */
export default function Experience() {
    const { reducedMotion, performanceMode } = useApp()
    const groupRef = useRef()

    useFrame((state) => {
        const p = scrollState.progress
        const targetY = p * 3.5
        const targetZ = 10 - p * 3.5

        // If reduced motion, snap faster (less dizzying)
        const lerpFactor = reducedMotion ? 1 : 0.035

        state.camera.position.y += (targetY - state.camera.position.y) * lerpFactor
        state.camera.position.z += (targetZ - state.camera.position.z) * lerpFactor
        state.camera.lookAt(0, state.camera.position.y * 0.55, 0)
    })

    // Particle count throttling
    const particleCount = performanceMode ? 40 : (reducedMotion ? 50 : 300)
    const petalCount = performanceMode ? 20 : (reducedMotion ? 0 : 80)

    return (
        <>
            <color attach="background" args={['#0a0e1a']} />
            <fog attach="fog" args={['#0d1b2a', 12, 50]} />
            <SkyBackground />

            {/* New Scene Atmosphere (Per-scene 3D elements) */}
            <SceneAtmosphere />

            <ambientLight intensity={0.35} color="#b8a9c9" />
            <directionalLight position={[6, 10, 5]} intensity={0.7} color="#fef5e7" />
            <pointLight position={[-4, 3, 4]} intensity={0.5} color="#e8a0bf" distance={18} decay={2} />
            <pointLight position={[4, -1, 3]} intensity={0.3} color="#b8a9c9" distance={14} decay={2} />
            <pointLight position={[0, 5, -3]} intensity={0.4} color="#f0c987" distance={20} decay={2} />
            {/* Extra rose-tinted rim light for love ambiance */}
            <pointLight position={[-6, 2, 6]} intensity={0.25} color="#f8c8dc" distance={20} decay={2} />
            <pointLight position={[6, 4, -5]} intensity={0.2} color="#e8a0bf" distance={22} decay={2} />

            <group ref={groupRef}>
                {/* Hero flower */}
                <Flower position={[0, -1.2, 0]} scale={1} bloomDelay={0} />

                {/* Original garden flowers */}
                <Flower position={[-2.8, -1.2, -2.5]} scale={0.55} bloomDelay={0.12} gardenAppearAt={0.35} />
                <Flower position={[3.0, -1.2, -3.0]} scale={0.5} bloomDelay={0.2} gardenAppearAt={0.33} />
                <Flower position={[-1.8, -1.2, -4.5]} scale={0.4} bloomDelay={0.3} gardenAppearAt={0.38} />
                <Flower position={[1.8, -1.2, -1.8]} scale={0.6} bloomDelay={0.15} gardenAppearAt={0.31} />
                <Flower position={[-3.8, -1.2, -5.5]} scale={0.35} bloomDelay={0.35} gardenAppearAt={0.4} />
                <Flower position={[3.5, -1.2, -5.0]} scale={0.38} bloomDelay={0.4} gardenAppearAt={0.42} />
                <Flower position={[0.5, -1.2, -6.0]} scale={0.32} bloomDelay={0.45} gardenAppearAt={0.44} />

                {/* Extended garden — 15 more flowers for lush field */}
                <Flower position={[-4.5, -1.2, -1.5]} scale={0.42} bloomDelay={0.18} gardenAppearAt={0.32} />
                <Flower position={[4.5, -1.2, -2.0]} scale={0.48} bloomDelay={0.22} gardenAppearAt={0.34} />
                <Flower position={[-1.0, -1.2, -7.5]} scale={0.28} bloomDelay={0.5} gardenAppearAt={0.46} />
                <Flower position={[2.5, -1.2, -7.0]} scale={0.3} bloomDelay={0.48} gardenAppearAt={0.45} />
                <Flower position={[-5.5, -1.2, -3.5]} scale={0.32} bloomDelay={0.38} gardenAppearAt={0.41} />
                <Flower position={[5.0, -1.2, -4.5]} scale={0.35} bloomDelay={0.42} gardenAppearAt={0.43} />
                <Flower position={[-3.0, -1.2, -8.0]} scale={0.25} bloomDelay={0.52} gardenAppearAt={0.48} />
                <Flower position={[1.0, -1.2, -8.5]} scale={0.22} bloomDelay={0.55} gardenAppearAt={0.5} />
                <Flower position={[-6.0, -1.2, -6.0]} scale={0.28} bloomDelay={0.47} gardenAppearAt={0.47} />
                <Flower position={[6.0, -1.2, -6.5]} scale={0.26} bloomDelay={0.5} gardenAppearAt={0.49} />
                <Flower position={[0, -1.2, -9.0]} scale={0.2} bloomDelay={0.58} gardenAppearAt={0.52} />
                <Flower position={[-2.0, -1.2, -9.5]} scale={0.18} bloomDelay={0.6} gardenAppearAt={0.54} />
                <Flower position={[3.5, -1.2, -9.0]} scale={0.2} bloomDelay={0.58} gardenAppearAt={0.53} />
                <Flower position={[-4.0, -1.2, -10.0]} scale={0.16} bloomDelay={0.62} gardenAppearAt={0.55} />
                <Flower position={[4.8, -1.2, -8.5]} scale={0.24} bloomDelay={0.53} gardenAppearAt={0.5} />

                {/* Particles (pollen + hearts) */}
                <Particles count={particleCount} />

                {/* Falling petals (rose petals drifting down) */}
                {petalCount > 0 && <FallingPetals count={petalCount} />}

                {/* Light sprites (visible in scenes 5-6) */}
                <LightSprites />
            </group>
        </>
    )
}
