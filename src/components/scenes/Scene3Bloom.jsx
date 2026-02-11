/**
 * Scene3Bloom.jsx — "First Bloom"
 * Categories: #9 Morphing Effects, #17 Liquid Motion Effects, #21 Doodles
 *
 * SVG morphing: seed → bud → flower (scroll-synced)
 * Liquid-mask CSS transition via clip-path.
 * Doodle flower decorations.
 */

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../../context/AppContext'
import { strings } from '../../content/strings'
import { DoodleFlower, DoodleHeart } from '../SVGDoodles'

/* ── SVG Morphing Shapes: seed → bud → flower ── */
const morphShapes = {
    seed: "M50 80 C48 75 45 70 50 65 C55 70 52 75 50 80Z",
    bud: "M50 75 C40 60 35 45 40 35 C45 25 50 30 50 30 C50 30 55 25 60 35 C65 45 60 60 50 75Z",
    bloom: "M50 70 C30 60 15 45 20 30 C25 15 40 20 50 25 C60 20 75 15 80 30 C85 45 70 60 50 70Z",
    full: "M50 65 C25 55 10 40 15 22 C20 8 35 12 45 18 C48 10 52 10 55 18 C65 12 80 8 85 22 C90 40 75 55 50 65Z",
}

export default function Scene3Bloom() {
    const { t, memeMode, triggerMeme } = useApp()
    const triggered = useRef(false)
    const morphRef = useRef(null)
    const containerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Liquid mask entrance (clip-path reveal)
            gsap.from('.sc-3 .liquid-reveal', {
                scrollTrigger: {
                    trigger: '.sc-3',
                    start: 'top 80%',
                    end: 'top 40%',
                    scrub: 1,
                },
                clipPath: 'circle(0% at 50% 50%)',
                opacity: 0,
            })
            gsap.set('.sc-3 .liquid-reveal', { clipPath: 'circle(100% at 50% 50%)' })

            // 2. SVG Morphing: seed → bud → bloom → full flower
            if (morphRef.current) {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: '.sc-3',
                        start: 'top 70%',
                        end: 'bottom 40%',
                        scrub: 1.5,
                    },
                })

                tl.to(morphRef.current, {
                    attr: { d: morphShapes.bud },
                    fill: 'rgba(232, 160, 191, 0.3)',
                    duration: 1,
                    ease: 'power2.inOut',
                })
                    .to(morphRef.current, {
                        attr: { d: morphShapes.bloom },
                        fill: 'rgba(232, 160, 191, 0.45)',
                        duration: 1,
                        ease: 'power2.inOut',
                    })
                    .to(morphRef.current, {
                        attr: { d: morphShapes.full },
                        fill: 'rgba(232, 160, 191, 0.6)',
                        duration: 1,
                        ease: 'power2.inOut',
                    })
            }

            // 3. Text reveal
            gsap.from('.sc-3 .t-poetic', {
                scrollTrigger: {
                    trigger: '.sc-3',
                    start: 'top 65%',
                    end: 'top 30%',
                    scrub: 1,
                    onUpdate: (self) => {
                        if (memeMode && !triggered.current && self.progress > 0.5) {
                            triggered.current = true
                            triggerMeme('bloom-halfway')
                        }
                    },
                },
                y: 50,
                opacity: 0,
                scale: 0.96,
            })

            // 4. Petal burst (visible at 60% scroll)
            gsap.from('.sc-3 .petal-burst', {
                scrollTrigger: {
                    trigger: '.sc-3',
                    start: '45% center',
                    end: '60% center',
                    scrub: 1,
                },
                scale: 0,
                opacity: 0,
                rotation: -90,
            })

            // 5. Text fade out
            gsap.to('.sc-3 .t-poetic', {
                scrollTrigger: {
                    trigger: '.sc-3',
                    start: '65% center',
                    end: 'bottom 20%',
                    scrub: 1,
                },
                y: -40,
                opacity: 0,
            })

            // 6. Liquid blob filter animation
            gsap.to('.sc-3 .liquid-filter-blob', {
                scrollTrigger: {
                    trigger: '.sc-3',
                    start: 'top 80%',
                    end: 'bottom 40%',
                    scrub: 1,
                },
                attr: { baseFrequency: '0.015' },
            })

        })

        return () => ctx.revert()
    }, [memeMode, triggerMeme])

    return (
        <section ref={containerRef} className="scene sc-3" style={{ minHeight: '170vh', position: 'relative' }}>

            {/* Liquid SVG filter */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
                <defs>
                    <filter id="liquid-filter">
                        <feTurbulence className="liquid-filter-blob" type="fractalNoise" baseFrequency="0.003" numOctaves="3" result="noise" />
                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                </defs>
            </svg>

            {/* Morphing flower SVG */}
            <div className="morph-flower-container" aria-hidden="true">
                <svg viewBox="0 0 100 100" width="200" height="200" style={{ overflow: 'visible' }}>
                    <path
                        ref={morphRef}
                        d={morphShapes.seed}
                        fill="rgba(232, 160, 191, 0.15)"
                        stroke="var(--rose)"
                        strokeWidth="0.8"
                        opacity="0.7"
                    />
                </svg>
            </div>

            {/* Petal burst decorations */}
            <div className="petal-burst" aria-hidden="true">
                {[...Array(8)].map((_, i) => (
                    <span
                        key={i}
                        className="petal-burst__petal"
                        style={{
                            '--petal-angle': `${i * 45}deg`,
                            '--petal-delay': `${i * 0.05}s`,
                        }}
                    >🌸</span>
                ))}
            </div>

            {/* Doodle decorations */}
            <div className="doodle-container" style={{ position: 'absolute', left: '8%', top: '15%' }}>
                <DoodleFlower trigger=".sc-3" startAt="top 75%" />
            </div>
            <div className="doodle-container" style={{ position: 'absolute', right: '10%', top: '60%' }}>
                <DoodleHeart trigger=".sc-3" startAt="top 50%" />
            </div>

            <div className="scene-inner liquid-reveal">
                <p className="t-poetic" style={{ whiteSpace: 'pre-line' }}>
                    {t(strings.bloomText)}
                </p>
            </div>
        </section>
    )
}
