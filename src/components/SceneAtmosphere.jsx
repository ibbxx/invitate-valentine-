import { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from './scrollStore'
import { Float, Stars, Cloud, Sparkles, Text as Text3D } from '@react-three/drei'

export default function SceneAtmosphere() {
    return (
        <group>
            {/* Scene 1: Night Sky (Stars) */}
            <Scene1Stars />

            {/* Scene 2: Romantic (Floating Hearts) */}
            <Scene2Hearts />

            {/* Scene 3: Playful (Bubbles) */}
            <Scene3Bubbles />

            {/* Scene 4: Warm Garden (Clouds) */}
            <Scene4Clouds />

            {/* Scene 5: Abstract (Floating Tiles) */}
            <Scene5Tiles />

            {/* Scene 6: Funny (Question Marks) */}
            <Scene6QuestionMarks />

            {/* Scene 7: Passionate (Rose Storm) */}
            <Scene7RoseStorm />
        </group>
    )
}

// ── Scene 1: Stars (Fade out after transition) ──
function Scene1Stars() {
    const ref = useRef()
    useFrame(() => {
        if (!ref.current) return
        // Visible only in Scene 1 (scroll 0 to ~0.15)
        const p = scrollState.progress
        const alpha = 1 - THREE.MathUtils.smoothstep(p, 0.1, 0.18)
        ref.current.visible = alpha > 0
        if (ref.current.visible) {
            ref.current.position.y = p * 10 // Parallax
        }
    })
    return (
        <group ref={ref}>
            <Stars radius={20} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        </group>
    )
}

// ── Scene 2: Hearts (Fade in 0.15 -> 0.3) ──
function Scene2Hearts() {
    const ref = useRef()
    const instances = useMemo(() => {
        const temp = []
        for (let i = 0; i < 30; i++) {
            temp.push({
                x: (Math.random() - 0.5) * 10,
                y: (Math.random() - 0.5) * 10,
                z: (Math.random() - 0.5) * 5 - 5,
                scale: Math.random() * 0.3 + 0.1,
                speed: Math.random() * 0.5 + 0.2
            })
        }
        return temp
    }, [])

    useFrame((state) => {
        if (!ref.current) return
        const p = scrollState.progress
        // Visible Scene 2 (0.12 -> 0.28)
        const alpha = THREE.MathUtils.smoothstep(p, 0.12, 0.15) * (1 - THREE.MathUtils.smoothstep(p, 0.25, 0.3))
        ref.current.visible = alpha > 0.01

        if (ref.current.visible) {
            ref.current.children.forEach((child, i) => {
                const data = instances[i]
                child.position.y += data.speed * 0.01
                if (child.position.y > 5) child.position.y = -5
                child.material.opacity = alpha
            })
        }
    })

    return (
        <group ref={ref} visible={false}>
            {instances.map((d, i) => (
                <mesh key={i} position={[d.x, d.y, d.z]} scale={d.scale}>
                    <planeGeometry />
                    <meshBasicMaterial
                        transparent
                        color="#ff6b6b"
                        depthWrite={false}
                        alphaMap={null} // TODO: Add heart texture logic or use shape
                    >
                        {/* Simple heart shape via shader or just a colored quad for now, better to use text or loading a texture */}
                    </meshBasicMaterial>
                    <TextSprite text="💖" size={d.scale * 3} opacity={0.8} />
                </mesh>
            ))}
        </group>
    )
}

// ── Helper: TextSprite ──
function TextSprite({ text, size, opacity = 1 }) {
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group>
                <DreiText text={text} fontSize={size} opacity={opacity} />
            </group>
        </Float>
    )
}

function DreiText({ text, fontSize, opacity }) {
    // Lazy load Text from zwei if needed, or just use drei's Text
    // Text import already exists at top
    // const { Text } = require('@react-three/drei') <--- Removed this line
    return (
        <Text3D
            fontSize={fontSize}
            color="white"
            anchorX="center"
            anchorY="middle"
            fillOpacity={opacity}
            outlineWidth={0.02}
            outlineColor="#c4547a"
            font="/fonts/Inter-Bold.woff"
        >
            {text}
        </Text3D>
    )
}


// ── Scene 3: Bubbles ──
function Scene3Bubbles() {
    const ref = useRef()
    useFrame(() => {
        if (!ref.current) return
        const p = scrollState.progress
        const alpha = THREE.MathUtils.smoothstep(p, 0.28, 0.32) * (1 - THREE.MathUtils.smoothstep(p, 0.40, 0.45))
        ref.current.visible = alpha > 0.01
        if (ref.current.visible) {
            // Animate upward
            ref.current.position.y = (p - 0.3) * 20
        }
    })

    return (
        <group ref={ref} visible={false}>
            <Sparkles count={50} scale={12} size={4} speed={0.4} opacity={0.6} color="#a0e8af" />
            {/* Big bubbles */}
            {Array.from({ length: 8 }).map((_, i) => (
                <mesh key={i} position={[(Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 5]}>
                    <sphereGeometry args={[0.3, 16, 16]} />
                    <meshPhysicalMaterial
                        roughness={0}
                        transmission={0.9}
                        thickness={1}
                        color="#ebf8ff"
                        transparent
                        opacity={0.6}
                    />
                </mesh>
            ))}
        </group>
    )
}

// ── Scene 4: Clouds ──
function Scene4Clouds() {
    const ref = useRef()
    useFrame(() => {
        if (!ref.current) return
        const p = scrollState.progress
        const alpha = THREE.MathUtils.smoothstep(p, 0.42, 0.45) * (1 - THREE.MathUtils.smoothstep(p, 0.55, 0.6))
        ref.current.visible = alpha > 0.01
    })

    return (
        <group ref={ref} visible={false} position={[0, 0, -5]}>
            <Cloud position={[-4, 2, -5]} opacity={0.5} speed={0.2} width={10} depth={1.5} segments={20} color="#fff0f5" />
            <Cloud position={[4, -2, -8]} opacity={0.5} speed={0.2} width={10} depth={1.5} segments={20} color="#fff0f5" />
        </group>
    )
}

// ── Scene 5: Abstract Tiles ──
function Scene5Tiles() {
    const ref = useRef()
    useFrame(({ clock }) => {
        if (!ref.current) return
        const p = scrollState.progress
        const alpha = THREE.MathUtils.smoothstep(p, 0.58, 0.62) * (1 - THREE.MathUtils.smoothstep(p, 0.72, 0.75))
        ref.current.visible = alpha > 0.01

        if (ref.current.visible) {
            ref.current.rotation.y = clock.getElapsedTime() * 0.1
            ref.current.rotation.z = clock.getElapsedTime() * 0.05
        }
    })

    return (
        <group ref={ref} visible={false}>
            {Array.from({ length: 12 }).map((_, i) => (
                <Float key={i} speed={2} rotationIntensity={1} floatIntensity={2}>
                    <mesh position={[(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 5 - 2]}>
                        <boxGeometry args={[0.8, 0.8, 0.05]} />
                        <meshStandardMaterial color="#f0c987" metalness={0.5} roughness={0.2} />
                    </mesh>
                </Float>
            ))}
        </group>
    )
}

// ── Scene 6: Question Marks ──
function Scene6QuestionMarks() {
    const ref = useRef()
    useFrame(() => {
        if (!ref.current) return
        const p = scrollState.progress
        const alpha = THREE.MathUtils.smoothstep(p, 0.72, 0.75) * (1 - THREE.MathUtils.smoothstep(p, 0.82, 0.85))
        ref.current.visible = alpha > 0.01
    })

    return (
        <group ref={ref} visible={false}>
            {Array.from({ length: 8 }).map((_, i) => (
                <group key={i} position={[(Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4]}>
                    <DreiText text="?" fontSize={1.5} opacity={0.3} />
                </group>
            ))}
        </group>
    )
}

// ── Scene 7: Rose Storm ──
function Scene7RoseStorm() {
    const ref = useRef()
    useFrame(({ clock }) => {
        if (!ref.current) return
        const p = scrollState.progress
        const alpha = THREE.MathUtils.smoothstep(p, 0.85, 0.88)
        ref.current.visible = alpha > 0.01

        if (ref.current.visible) {
            // Stormy wind rotation
            ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.2
        }
    })

    return (
        <group ref={ref} visible={false}>
            <Sparkles count={100} scale={10} size={6} speed={2} opacity={0.6} color="#c4547a" />
            {Array.from({ length: 20 }).map((_, i) => (
                <mesh key={i} position={[(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6]}>
                    <planeGeometry args={[0.3, 0.3]} />
                    <meshBasicMaterial color="#c4547a" side={THREE.DoubleSide} transparent />
                </mesh>
            ))}
        </group>
    )
}
