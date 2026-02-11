/**
 * FallingPetals.jsx — Instanced mesh of falling flower petals
 * Category: #6 Ambient Background Motion, #20 Background Animations
 *
 * Rose petals drift gently from above. Intensity increases with scroll.
 * Uses InstancedMesh for GPU performance.
 */

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from './scrollStore'

// Petal shape — thin ellipse with slight bend
function createPetalGeometry() {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.bezierCurveTo(0.15, 0.3, 0.1, 0.7, 0, 1.0)
    shape.bezierCurveTo(-0.1, 0.7, -0.15, 0.3, 0, 0)

    const geom = new THREE.ShapeGeometry(shape, 8)
    geom.scale(0.18, 0.25, 1) // Small petal size
    return geom
}

const PETAL_COLORS = [
    new THREE.Color('#e8a0bf'), // rose
    new THREE.Color('#f0b6cc'), // blush
    new THREE.Color('#f8c8dc'), // light pink
    new THREE.Color('#d4c5e2'), // lavender
    new THREE.Color('#f0c987'), // warm gold
    new THREE.Color('#fce4ec'), // soft pink
]

export default function FallingPetals({ count = 80 }) {
    const meshRef = useRef()
    const dummy = useMemo(() => new THREE.Object3D(), [])

    // Per-petal data
    const petalData = useMemo(() => {
        return Array.from({ length: count }, () => ({
            x: (Math.random() - 0.5) * 28,
            y: Math.random() * 20 + 5,
            z: (Math.random() - 0.5) * 18 - 3,
            speedY: 0.2 + Math.random() * 0.4,  // fall speed
            swayAmp: 0.3 + Math.random() * 0.8,  // horizontal sway amplitude
            swayFreq: 0.3 + Math.random() * 0.5,  // sway frequency
            rotSpeed: 0.5 + Math.random() * 2.0,  // rotation speed
            phase: Math.random() * Math.PI * 2,    // random phase offset
            colorIdx: Math.floor(Math.random() * PETAL_COLORS.length),
            scale: 0.6 + Math.random() * 0.8,
        }))
    }, [count])

    const geometry = useMemo(() => createPetalGeometry(), [])

    useFrame((state) => {
        if (!meshRef.current) return
        const t = state.clock.elapsedTime
        const scroll = scrollState.progress

        // Petals become denser as story progresses
        const visibleCount = Math.floor(count * (0.15 + scroll * 0.85))

        petalData.forEach((p, i) => {
            if (i >= visibleCount) {
                // Hide petal by scaling to 0
                dummy.scale.set(0, 0, 0)
                dummy.updateMatrix()
                meshRef.current.setMatrixAt(i, dummy.matrix)
                return
            }

            // Drift downward
            let y = p.y - ((t * p.speedY + p.phase * 2) % 28) + 6
            if (y < -8) y += 28 // wrap around

            // Horizontal sway
            const x = p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp

            // Gentle Z sway
            const z = p.z + Math.cos(t * p.swayFreq * 0.7 + p.phase) * 0.3

            dummy.position.set(x, y, z)
            dummy.rotation.set(
                Math.sin(t * p.rotSpeed * 0.5 + p.phase) * 0.8,
                t * p.rotSpeed * 0.3 + p.phase,
                Math.cos(t * p.rotSpeed * 0.3 + p.phase) * 0.6
            )
            const s = p.scale * (0.7 + scroll * 0.3)
            dummy.scale.set(s, s, s)
            dummy.updateMatrix()
            meshRef.current.setMatrixAt(i, dummy.matrix)

            // Set color
            meshRef.current.setColorAt(i, PETAL_COLORS[p.colorIdx])
        })

        meshRef.current.instanceMatrix.needsUpdate = true
        if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true
    })

    return (
        <instancedMesh ref={meshRef} args={[geometry, null, count]} frustumCulled={false}>
            <meshBasicMaterial
                side={THREE.DoubleSide}
                transparent
                opacity={0.75}
                depthWrite={false}
            />
        </instancedMesh>
    )
}
