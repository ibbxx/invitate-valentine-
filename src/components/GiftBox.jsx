/**
 * GiftBox.jsx — Interactive 3D/faux-3D gift box opening
 * Categories: #12 Microinteractions, #26 Hover Effects, #29 Claymorphic
 *
 * - Scroll: box appears, rotates slightly, ribbon wiggles
 * - Click/Tap: lid opens with spring easing, confetti hearts burst
 * - Inside: triggers PhotoFlipbook reveal
 */

import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../context/AppContext'

export default function GiftBox({ onOpen }) {
    const { reducedMotion, triggerMeme } = useApp()
    const [opened, setOpened] = useState(false)
    const [bloom, setBloom] = useState(false)
    const [confetti, setConfetti] = useState([])
    const boxRef = useRef(null)

    // Scroll-triggered wiggle
    useEffect(() => {
        if (opened) return

        const ctx = gsap.context(() => {
            // Wiggle when visible
            gsap.to(boxRef.current, {
                scrollTrigger: {
                    trigger: boxRef.current,
                    start: 'top 70%',
                    toggleActions: 'play pause resume reset'
                },
                rotation: 2,
                duration: 0.15,
                repeat: 5,
                yoyo: true,
                ease: 'sine.inOut',
                delay: 0.5,
                onComplete: () => {
                    gsap.to(boxRef.current, { rotation: 0, duration: 0.2 })
                }
            })
        }, boxRef)

        return () => ctx.revert()
    }, [opened])

    const handleOpen = () => {
        if (opened) return
        setOpened(true)
        setBloom(true) // Trigger light burst
        triggerMeme('gift-open')

        // Reduced motion: fewer confetti, slower
        const count = reducedMotion ? 8 : 40

        // Generate confetti hearts
        const hearts = Array.from({ length: count }, (_, i) => ({
            id: i,
            x: Math.random() * 200 - 100,
            y: -(Math.random() * 150 + 50),
            r: Math.random() * 360,
            delay: Math.random() * 0.4,
            size: 8 + Math.random() * 14,
            color: ['#e8a0bf', '#f0b6cc', '#f8c8dc', '#f0c987', '#d4c5e2'][Math.floor(Math.random() * 5)],
        }))
        setConfetti(hearts)

        // Reset bloom after animation
        setTimeout(() => setBloom(false), 800)
        setTimeout(() => onOpen?.(), 800)
    }

    return (
        <div className="gift-box-wrapper">
            {/* Light Bloom Burst */}
            <div className={`gift-bloom ${bloom ? 'active' : ''}`} aria-hidden="true" />

            <div
                ref={boxRef}
                className={`gift-box ${opened ? 'gift-box--opened' : ''}`}
                onClick={handleOpen}
                onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
                role="button"
                tabIndex={0}
                aria-label="Open the gift box"
            >
                {/* Confetti burst */}
                {confetti.length > 0 && (
                    <div className="gift-confetti" aria-hidden="true">
                        {confetti.map(h => (
                            <span
                                key={h.id}
                                className="confetti-heart"
                                style={{
                                    '--cx': `${h.x}px`,
                                    '--cy': `${h.y}px`,
                                    '--cr': `${h.r}deg`,
                                    '--cd': `${h.delay}s`,
                                    '--cs': `${h.size}px`,
                                    color: h.color,
                                }}
                            >
                                ♥
                            </span>
                        ))}
                    </div>
                )}

                {/* Lid */}
                <div className="gift-lid">
                    <div className="gift-lid__top" />
                    <div className="gift-lid__ribbon-v" />
                    <div className="gift-bow">
                        <span className="gift-bow__loop gift-bow__loop--l" />
                        <span className="gift-bow__loop gift-bow__loop--r" />
                        <span className="gift-bow__knot" />
                    </div>
                </div>

                {/* Box body */}
                <div className="gift-body">
                    <div className="gift-body__front" />
                    <div className="gift-body__ribbon" />
                    {!opened && (
                        <div className="gift-tap-hint">
                            <span className="gift-tap-icon">👆</span>
                            <span className="gift-tap-text">tap to open</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
