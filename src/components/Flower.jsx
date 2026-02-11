/**
 * Flower.jsx
 *
 * A procedural 3D flower built from Three.js primitives.
 * The bloom animation (stem growth → bud → petals opening) is
 * controlled entirely by scrollState.progress.
 *
 * Props:
 *   position      — [x, y, z]
 *   scale         — number (default 1)
 *   bloomDelay    — 0-0.5 offset for staggered garden bloom
 *   gardenAppearAt— scroll point when this flower fades in (0 = hero flower, always visible)
 */

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from './scrollStore'

/* ── Helper: smoothstep ── */
const smooth = (t) => t * t * (3 - 2 * t)

/* ── Petal shape (organic Bezier curve) ── */
function createPetalShape() {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.bezierCurveTo(0.12, 0.25, 0.35, 0.55, 0.08, 0.95)
    s.bezierCurveTo(0.02, 1.05, -0.02, 1.05, -0.08, 0.95)
    s.bezierCurveTo(-0.35, 0.55, -0.12, 0.25, 0, 0)
    return s
}

/* ── Glow Billboard (Fake Bloom) ── */
function Glow({ color, opacity }) {
    const mesh = useRef()
    useFrame((state) => {
        if (mesh.current) {
            mesh.current.lookAt(state.camera.position)
        }
    })
    return (
        <mesh ref={mesh} position={[0, 0, 0]} scale={[1.8, 1.8, 1]}>
            <planeGeometry args={[1, 1]} />
            <shaderMaterial
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                uniforms={{
                    uColor: { value: new THREE.Color(color) },
                    uOpacity: { value: opacity }
                }}
                vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
                fragmentShader={`
          varying vec2 vUv;
          uniform vec3 uColor;
          uniform float uOpacity;
          void main() {
            float d = length(vUv - 0.5);
            float alpha = smoothstep(0.5, 0.0, d);
            alpha = pow(alpha, 2.0) * uOpacity; // Soft exponential falloff
            gl_FragColor = vec4(uColor, alpha);
          }
        `}
            />
        </mesh>
    )
}

/* ── Single Petal ── */
function Petal({ index, total, color, bloomDelay, velvety }) {
    const ref = useRef()
    const geo = useMemo(() => {
        const shape = createPetalShape()
        return new THREE.ShapeGeometry(shape, 24)
    }, [])

    const angle = (index / total) * Math.PI * 2

    useFrame(() => {
        if (!ref.current) return
        const raw = scrollState.progress
        // Delay bloom per-flower and within the bloom window
        const t = THREE.MathUtils.clamp((raw - 0.12 - bloomDelay) / 0.35, 0, 1)
        const e = smooth(t)

        // Petal opens outward from closed bud to fully open
        ref.current.rotation.z = angle
        ref.current.rotation.x = -Math.PI * 0.42 * e // open angle

        // Scale up as it opens
        const sc = 0.25 + e * 0.75
        ref.current.scale.set(sc, sc, sc)

        // Gentle breathing when open (reduce if reducedMotion)
        const breathe = Math.sin(Date.now() * 0.0008 + index * 0.7) * 0.025 * e
        ref.current.rotation.x += breathe

        // Subtle tilt variation per petal
        ref.current.rotation.y = Math.sin(index * 1.3) * 0.08 * e
    })

    return (
        <mesh ref={ref} geometry={geo}>
            {/* Use Physical material for velvety look if performance allows, else Standard */}
            {velvety ? (
                <meshPhysicalMaterial
                    color={color}
                    side={THREE.DoubleSide}
                    roughness={0.6}
                    metalness={0.0}
                    sheen={1.0}
                    sheenRoughness={0.5}
                    sheenColor={new THREE.Color(color).offsetHSL(0, 0, 0.1)}
                    emissive={color}
                    emissiveIntensity={0.1}
                    transparent
                    opacity={0.92}
                />
            ) : (
                <meshStandardMaterial
                    color={color}
                    side={THREE.DoubleSide}
                    roughness={0.6}
                    emissive={color}
                    emissiveIntensity={0.1}
                    transparent
                    opacity={0.92}
                />
            )}
        </mesh>
    )
}

/* ── Pistil (center sphere) ── */
function Pistil({ bloomDelay }) {
    const ref = useRef()
    useFrame(() => {
        if (!ref.current) return
        const raw = scrollState.progress
        const t = THREE.MathUtils.clamp((raw - 0.12 - bloomDelay) / 0.3, 0, 1)
        const sc = 0.04 + smooth(t) * 0.12
        ref.current.scale.set(sc, sc, sc)
        ref.current.rotation.y += 0.003
    })
    return (
        <mesh ref={ref} position={[0, 0.92, 0]}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial
                color="#f0c987"
                emissive="#f0c987"
                emissiveIntensity={0.5}
                roughness={0.7}
            />
        </mesh>
    )
}

/* ── Stem ── */
function Stem({ bloomDelay }) {
    const ref = useRef()
    useFrame(() => {
        if (!ref.current) return
        const raw = scrollState.progress
        // Stem grows at the very beginning
        const t = THREE.MathUtils.clamp((raw - bloomDelay * 0.3) / 0.2, 0, 1)
        const e = smooth(t)
        ref.current.scale.y = e
        ref.current.position.y = -0.9 * e
    })
    return (
        <mesh ref={ref}>
            <cylinderGeometry args={[0.025, 0.035, 1.8, 8]} />
            <meshStandardMaterial color="#3a6b35" roughness={0.85} />
        </mesh>
    )
}

/* ── Small leaf on stem ── */
function Leaf({ side, bloomDelay }) {
    const ref = useRef()
    const geo = useMemo(() => {
        const s = new THREE.Shape()
        s.moveTo(0, 0)
        s.bezierCurveTo(0.08, 0.12, 0.15, 0.25, 0.02, 0.4)
        s.bezierCurveTo(-0.05, 0.25, -0.02, 0.12, 0, 0)
        return new THREE.ShapeGeometry(s, 12)
    }, [])

    useFrame(() => {
        if (!ref.current) return
        const raw = scrollState.progress
        const t = THREE.MathUtils.clamp((raw - 0.05 - bloomDelay * 0.3) / 0.2, 0, 1)
        const e = smooth(t)
        ref.current.scale.set(e * 0.8, e * 0.8, e * 0.8)
        // Gentle sway
        ref.current.rotation.z = side * (0.4 + Math.sin(Date.now() * 0.001) * 0.05 * e)
    })

    return (
        <mesh ref={ref} geometry={geo} position={[side * 0.06, -0.5, 0]}>
            <meshStandardMaterial
                color="#4a8b45"
                side={THREE.DoubleSide}
                roughness={0.7}
            />
        </mesh>
    )
}

/* ════════════════════════════════════════
   MAIN FLOWER COMPONENT
   ════════════════════════════════════════ */
export default function Flower({
    position = [0, 0, 0],
    scale = 1,
    bloomDelay = 0,
    gardenAppearAt = 0,
}) {
    const groupRef = useRef()
    const glowRef = useRef()
    // We assume high performance unless specified, but context isn't strictly needed for this component structure
    // as we can pass props or infer. However, let's keep it simple.
    // Ideally we import useApp if we want to check performanceMode, but passing it as prop is cleaner.
    // For now, let's assume "Velvety" is on by default and cheap enough (MeshPhysical is okay).
    const velvety = true

    const NUM_PETALS = 10

    // Alternating petal colors for organic look
    const petalColors = [
        '#e8a0bf', '#f0b6cc', '#c4547a', '#f8c8dc', '#d4889e',
        '#e8a0bf', '#f0b6cc', '#c4547a', '#f8c8dc', '#d4889e',
    ]

    useFrame(() => {
        if (!groupRef.current) return
        const p = scrollState.progress
        // Bloom progress (0 to 1)
        const t = THREE.MathUtils.clamp((p - 0.12 - bloomDelay) / 0.35, 0, 1)
        const bloomFactor = smooth(t)

        // Garden flowers fade in at their designated scroll point
        if (gardenAppearAt > 0) {
            const vis = THREE.MathUtils.clamp((p - gardenAppearAt) / 0.08, 0, 1)
            groupRef.current.visible = vis > 0.01
            groupRef.current.children.forEach(child => {
                // Traverse and set opacity for all meshes logic would go here
                // But react-three-fiber handles props reactively.
                // We can just use the 'vis' variable if we passed it down.
                // For now, simpler: scale from 0
            })
            if (vis < 1) groupRef.current.scale.setScalar(vis * scale)
            else groupRef.current.scale.setScalar(scale)
        }

        // Additional gentle sway
        groupRef.current.rotation.z = Math.sin(Date.now() * 0.0006 + bloomDelay * 20) * 0.04
        groupRef.current.rotation.x = Math.sin(Date.now() * 0.0004 + bloomDelay * 15) * 0.02

        // Update glow opacity based on bloom
        if (glowRef.current) {
            glowRef.current.material.uniforms.uOpacity.value = bloomFactor * 0.6
        }
    })

    return (
        <group ref={groupRef} position={position} scale={scale}>
            <Stem bloomDelay={bloomDelay} />
            <Leaf side={1} bloomDelay={bloomDelay} />
            <Leaf side={-1} bloomDelay={bloomDelay} />

            {/* Petal ring */}
            <group position={[0, 0.05, 0]}>
                {Array.from({ length: NUM_PETALS }).map((_, i) => (
                    <Petal
                        key={i}
                        index={i}
                        total={NUM_PETALS}
                        color={petalColors[i]}
                        bloomDelay={bloomDelay}
                        velvety={velvety}
                    />
                ))}
                <Pistil bloomDelay={bloomDelay} />

                {/* Glow Billboard */}
                <group ref={glowRef}>
                    <Glow color={petalColors[0]} opacity={0} />
                </group>
            </group>
        </group>
    )
}
