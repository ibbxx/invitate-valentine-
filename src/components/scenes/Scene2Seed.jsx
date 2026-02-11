/**
 * Scene2Seed.jsx — "A Tiny Seed of Love"
 * Categories: #7 Line Animation, #8 Self-Drawing Effects, #14 Parallax
 *
 * Cinematic scroll sequence:
 * - Vine draws itself as you scroll (SVG dashoffset).
 * - Floating hearts drift upward at different speeds (Parallax).
 * - Text fades in progressively with a soft blur lift.
 */

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../../context/AppContext'
import { strings } from '../../content/strings'
import { DoodleFlower, DoodleCloud } from '../SVGDoodles'

export default function Scene2Seed() {
    const { t, reducedMotion } = useApp()
    const containerRef = useRef(null)
    const vineRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Self-drawing Vine (Scroll-driven)
            const vinePath = vineRef.current
            if (vinePath) {
                const length = vinePath.getTotalLength()
                gsap.set(vinePath, { strokeDasharray: length, strokeDashoffset: length })

                gsap.to(vinePath, {
                    strokeDashoffset: 0,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 70%',
                        end: 'bottom 80%',
                        scrub: 1.5 // Smooth drawing
                    }
                })
            }

            // 2. Parallax Floating Hearts (Skip if reduced motion)
            if (!reducedMotion) {
                gsap.utils.toArray('.seed-heart').forEach((heart, i) => {
                    const speed = (i + 1) * 30
                    gsap.to(heart, {
                        y: -speed,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.5
                        }
                    })
                })
            }

            // 3. Poetic Text Reveal (Soft Blur Lift)
            gsap.from('.t-poetic', {
                y: 40,
                opacity: 0,
                filter: 'blur(8px)',
                duration: 1.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.t-poetic',
                    start: 'top 85%',
                    end: 'bottom 85%',
                    toggleActions: 'play none none reverse'
                }
            })

            // 4. Universal Blooming (Pop-in animation)
            gsap.from('.seed-heart, .doodle-flower, .doodle-cloud', {
                scale: 0,
                opacity: 0,
                duration: 1.2,
                stagger: {
                    amount: 1,
                    from: "random"
                },
                transformOrigin: 'center center',
                ease: "elastic.out(1, 0.75)",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                }
            })

        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={containerRef} className="scene sc-2" style={{ minHeight: '150vh', position: 'relative' }}>

            {/* Parallax Layer: Floating Hearts — 20 total */}
            {[
                { size: 80, left: '85%', top: '20%', fill: false, opacity: 0.6 },
                { size: 50, left: '15%', top: '60%', fill: true, opacity: 0.4 },
                { size: 40, left: '75%', top: '45%', fill: true, opacity: 0.35 },
                { size: 60, left: '5%', top: '30%', fill: false, opacity: 0.5 },
                { size: 35, left: '90%', top: '70%', fill: true, opacity: 0.3 },
                { size: 45, left: '55%', top: '10%', fill: false, opacity: 0.45 },
                { size: 30, left: '35%', top: '80%', fill: true, opacity: 0.35 },
                { size: 55, left: '65%', top: '55%', fill: false, opacity: 0.4 },
                { size: 25, left: '25%', top: '15%', fill: true, opacity: 0.3 },
                { size: 70, left: '45%', top: '40%', fill: false, opacity: 0.45 },
                { size: 32, left: '8%', top: '85%', fill: true, opacity: 0.35 },
                { size: 38, left: '72%', top: '75%', fill: false, opacity: 0.4 },
                { size: 28, left: '50%', top: '65%', fill: true, opacity: 0.3 },
                { size: 42, left: '18%', top: '45%', fill: false, opacity: 0.45 },
                { size: 48, left: '82%', top: '35%', fill: true, opacity: 0.35 },
                { size: 22, left: '40%', top: '25%', fill: false, opacity: 0.5 },
                { size: 36, left: '60%', top: '85%', fill: true, opacity: 0.3 },
                { size: 55, left: '30%', top: '55%', fill: false, opacity: 0.35 },
                { size: 20, left: '95%', top: '50%', fill: true, opacity: 0.4 },
                { size: 44, left: '10%', top: '10%', fill: false, opacity: 0.45 },
            ].map((h, i) => (
                <div key={i} className="doodle-container" style={{ left: h.left, top: h.top, position: 'absolute' }}>
                    <svg viewBox="0 0 100 100" width={h.size} height={h.size} style={{ overflow: 'visible' }}>
                        <path
                            className="seed-heart"
                            d="M50 88 C25 68 8 52 8 35 C8 20 18 10 30 10 C38 10 45 15 50 22 C55 15 62 10 70 10 C82 10 92 20 92 35 C92 52 75 68 50 88Z"
                            fill={h.fill ? 'var(--rose-blush)' : 'none'}
                            stroke={h.fill ? 'none' : 'var(--rose)'}
                            strokeWidth="2"
                            opacity={h.opacity}
                        />
                    </svg>
                </div>
            ))}

            {/* Doodle decorations */}
            <div className="doodle-container" style={{ position: 'absolute', right: '8%', top: '12%' }}>
                <DoodleFlower trigger=".sc-2" startAt="top 80%" />
            </div>
            <div className="doodle-container" style={{ position: 'absolute', left: '3%', top: '50%' }}>
                <DoodleCloud trigger=".sc-2" startAt="top 60%" />
            </div>

            {/* Main Content */}
            <div className="scene-inner" style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>

                    {/* The Vine (Self-drawing) */}
                    <div className="doodle-vine-wrapper">
                        <svg className="doodle-vine" viewBox="0 0 100 300" width="80" height="240" fill="none">
                            <path ref={vineRef}
                                d="M50 300 C50 300 20 250 50 200 C80 150 20 100 50 50 C60 30 50 0 50 0"
                                stroke="var(--green-stem)" strokeWidth="3" strokeLinecap="round" />
                            {/* Leaves + flower buds on vine */}
                            <path d="M50 200 Q80 190 70 220" stroke="var(--green-stem)" strokeWidth="2" opacity="0.6" />
                            <path d="M50 100 Q20 90 30 120" stroke="var(--green-stem)" strokeWidth="2" opacity="0.6" />
                            <circle cx="50" cy="50" r="5" fill="var(--rose)" opacity="0.4" />
                            <circle cx="70" cy="220" r="4" fill="var(--rose-blush)" opacity="0.3" />
                        </svg>
                    </div>

                    <p className="t-poetic" style={{ whiteSpace: 'pre-line', marginTop: 0 }}>
                        {t(strings.seedText)}
                    </p>
                </div>
            </div>
        </section>
    )
}
