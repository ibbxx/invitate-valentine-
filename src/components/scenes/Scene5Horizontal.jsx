/**
 * Scene5Horizontal.jsx — Horizontal Journey
 * Categories: #15 Vertical + Horizontal Scrolling, #16 Mixed Media,
 *             #19 Isometric Animation
 *
 * Pinned horizontal scroll gallery with 4 panels.
 * Each panel has mixed media (text + grain effect).
 * One panel contains a mini isometric garden vignette.
 */

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../../context/AppContext'
import { strings } from '../../content/strings'
import { DoodleSparkle } from '../SVGDoodles'

/* ── Liquid Blob Background ── */
function LiquidBackground({ scrollTrigger }) {
    const pathRef = useRef()

    useEffect(() => {
        if (!scrollTrigger || !pathRef.current) return

        // Morph shapes
        const shapes = [
            "M10,50 Q30,10 50,20 T90,50 T50,90 T10,50", // Shape 1
            "M10,50 Q30,80 50,70 T90,50 T50,20 T10,50", // Shape 2
            "M20,50 Q40,10 60,30 T80,50 T60,90 T20,50", // Shape 3
            "M10,50 Q30,10 50,20 T90,50 T50,90 T10,50"  // Back to 1
        ]

        // Create timeline synced to the main horizontal scroll
        const tl = gsap.timeline({
            scrollTrigger: {
                ...scrollTrigger,
                scrub: 0.8 // Slightly detached liquid feel
            }
        })

        shapes.forEach((shape, i) => {
            if (i === 0) return
            tl.to(pathRef.current, {
                attr: { d: shape },
                ease: 'power1.inOut',
                duration: 1
            })
        })

    }, [scrollTrigger])

    return (
        <svg className="liquid-bg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path ref={pathRef} d="M10,50 Q30,10 50,20 T90,50 T50,90 T10,50" fill="url(#liquidGradient)" opacity="0.15" />
            <defs>
                <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--rose)" />
                    <stop offset="100%" stopColor="var(--deep-indigo)" />
                </linearGradient>
            </defs>
        </svg>
    )
}

/* ── Photo Placeholder (Mixed Media) ── */
function PhotoPlaceholder({ index }) {
    // TO REPLACE IMAGES:
    // 1. Add your images to /public/assets/ (e.g. photo1.jpg)
    // 2. Change style={{ backgroundImage: `url(/assets/photo${index}.jpg)` }}
    return (
        <div className="hz-photo-frame" style={{ transform: `rotate(${index % 2 === 0 ? -2 : 2}deg)` }}>
            <div className="hz-photo-inner">
                {/* Placeholder pattern */}
                <div style={{ width: '100%', height: '100%', background: 'var(--night-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '2rem', opcode: 0.2 }}>📷</span>
                </div>
            </div>
            <div className="hz-photo-tape" />
        </div>
    )
}

export default function Scene5Horizontal() {
    const { t } = useApp()
    const containerRef = useRef(null)
    const trackRef = useRef(null)
    const triggerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const panels = gsap.utils.toArray('.hz-panel')
            const track = trackRef.current

            // Calculate total width
            // We scroll xPercent: -100 * (panels - 1)

            triggerRef.current = {
                trigger: containerRef.current,
                pin: true,
                scrub: 1,
                end: () => '+=' + (containerRef.current.offsetWidth * (panels.length - 1))
            }

            const scrollTween = gsap.to(panels, {
                xPercent: -100 * (panels.length - 1),
                ease: 'none',
                scrollTrigger: triggerRef.current
            })

            // Bloom Iso-Flowers (Horizontal Scroll Linked)
            gsap.from('.iso-flower, .iso-tile, .iso-bench, .iso-heart-path', {
                scale: 0,
                opacity: 0,
                duration: 0.8,
                stagger: {
                    amount: 0.8,
                    from: "random"
                },
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: ".iso-garden",
                    containerAnimation: scrollTween,
                    start: "left 80%",
                }
            })

        }, containerRef)
        return () => ctx.revert()
    }, [])

    // Tilt Effect Handler
    const handleTilt = (e) => {
        const el = e.currentTarget
        const rect = el.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const centerX = rect.width / 2
        const centerY = rect.height / 2

        const rotateX = ((y - centerY) / centerY) * -5 // Max 5 deg tilt
        const rotateY = ((x - centerX) / centerX) * 5

        gsap.to(el, {
            rotationX: rotateX,
            rotationY: rotateY,
            transformPerspective: 1000,
            ease: 'power1.out',
            duration: 0.5
        })
    }

    const resetTilt = (e) => {
        gsap.to(e.currentTarget, {
            rotationX: 0,
            rotationY: 0,
            ease: 'back.out(1.5)',
            duration: 0.6
        })
    }

    return (
        <section ref={containerRef} className="scene sc-5 hz-container" style={{ minHeight: '100vh', overflow: 'hidden', position: 'relative' }}>

            <LiquidBackground scrollTrigger={triggerRef.current} />

            <div ref={trackRef} className="hz-track">
                {strings.horizontalPanels.map((panelKey, i) => (
                    <div key={i} className={`hz-panel hz-panel--${i + 1}`}>

                        <div className="hz-panel__content"
                            onMouseMove={handleTilt}
                            onMouseLeave={resetTilt}
                            style={{ transformStyle: 'preserve-3d' }}>

                            {/* Panel 1 & 4 can have photos */}
                            {(i === 0 || i === 3) && <PhotoPlaceholder index={i} />}

                            {/* Panel 3 has expanded isometric garden */}
                            {i === 2 && (
                                <div className="iso-garden" style={{ transform: 'rotateX(55deg) rotateZ(45deg) translateZ(40px)' }}>
                                    {/* Ground tiles */}
                                    <div className="iso-tile iso-tile--1" />
                                    <div className="iso-tile iso-tile--2" />
                                    <div className="iso-tile iso-tile--3" />
                                    <div className="iso-tile iso-tile--4" />
                                    <div className="iso-tile iso-tile--5" />
                                    <div className="iso-tile iso-tile--6" />
                                    {/* Flowers growing from tiles */}
                                    <div className="iso-flower" style={{ animationDelay: '0.2s' }}>🌸</div>
                                    <div className="iso-flower" style={{ left: '5px', top: '25px', fontSize: '0.8rem' }}>🌱</div>
                                    <div className="iso-flower" style={{ left: '-10px', top: '10px', fontSize: '0.9rem', animationDelay: '0.4s' }}>🌷</div>
                                    <div className="iso-flower" style={{ left: '20px', top: '-5px', fontSize: '0.7rem', animationDelay: '0.6s' }}>🌹</div>
                                    <div className="iso-flower" style={{ left: '-15px', top: '35px', fontSize: '0.6rem', animationDelay: '0.8s' }}>🌺</div>
                                    <div className="iso-flower" style={{ left: '25px', top: '20px', fontSize: '0.85rem', animationDelay: '1s' }}>💐</div>
                                    {/* Mini bench */}
                                    <div className="iso-bench" style={{ left: '30px', top: '30px' }}>🪑</div>
                                    {/* Heart path */}
                                    <div className="iso-heart-path" style={{ left: '-5px', top: '40px' }}>💕</div>
                                </div>
                            )}

                            {/* Flower border on panels */}
                            <div className="hz-flower-border" aria-hidden="true">
                                <span>🌸</span><span>✿</span><span>🌷</span><span>❀</span>
                            </div>

                            {/* Mixed media grain overlay */}
                            <div className="hz-grain" aria-hidden="true" />

                            <p className="hz-text t-poetic" style={{ transform: 'translateZ(20px)' }}>
                                {t(panelKey) || panelKey} {/* Fallback if key is string */}
                            </p>

                            <span className="hz-number" style={{ transform: 'translateZ(10px)' }}>
                                {String(i + 1).padStart(2, '0')}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
