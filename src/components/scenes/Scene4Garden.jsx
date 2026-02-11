/**
 * Scene4Garden.jsx — "Garden Awakens"
 * Categories: #14 Faux 3D, #31 Stop-Motion, #6 Ambient Background Motion
 *             #21 Doodle Animations
 *
 * Parallax multi-layer garden with abundant flowers.
 * Proper stop-motion "memory flash" with film-strip border + grain.
 * Doodle arrow decorations.
 */

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../../context/AppContext'
import { strings } from '../../content/strings'
import { DoodleArrow, DoodleSparkle } from '../SVGDoodles'

/* Stop-motion frames — sepia-tinted memory moments */
const STOP_FRAMES = [
    { emoji: '🌱', label: 'First meeting' },
    { emoji: '🌿', label: 'Growing closer' },
    { emoji: '🌸', label: 'First bloom' },
    { emoji: '🌹', label: 'Full love' },
]

export default function Scene4Garden() {
    const { t } = useApp()
    const [activeFrame, setActiveFrame] = useState(0)
    const containerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax layers — different speeds
            gsap.to('.sc-4 .parallax-layer--far', {
                scrollTrigger: {
                    trigger: '.sc-4',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
                y: -40,
            })
            gsap.to('.sc-4 .parallax-layer--mid', {
                scrollTrigger: {
                    trigger: '.sc-4',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
                y: -90,
            })
            gsap.to('.sc-4 .parallax-layer--near', {
                scrollTrigger: {
                    trigger: '.sc-4',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
                y: -150,
            })

            // Text fade in/out
            gsap.from('.sc-4 .t-poetic', {
                scrollTrigger: {
                    trigger: '.sc-4',
                    start: 'top 65%',
                    end: 'top 30%',
                    scrub: 1,
                },
                y: 60,
                opacity: 0,
            })
            gsap.to('.sc-4 .t-poetic', {
                scrollTrigger: {
                    trigger: '.sc-4',
                    start: '65% center',
                    end: 'bottom 20%',
                    scrub: 1,
                },
                opacity: 0,
            })

            // Stop-motion: frame sequence with stepped easing
            const smTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: '.sc-4',
                    start: '30% center',
                    end: '55% center',
                    scrub: true,
                },
            })

            // Reveal stop-motion container
            smTimeline.fromTo('.sc-4 .stopmotion-strip', {
                opacity: 0, scale: 0.9,
            }, {
                opacity: 1, scale: 1, duration: 0.3,
            })

            // Cycle through frames using stepped easing
            STOP_FRAMES.forEach((_, i) => {
                if (i === 0) return
                smTimeline.to({}, {
                    duration: 0.5,
                    onStart: () => setActiveFrame(i),
                    ease: `steps(1)`,
                })
            })

            // Fade out stop-motion
            smTimeline.to('.sc-4 .stopmotion-strip', {
                opacity: 0, y: -20, duration: 0.3,
            })

            // Flower rain — subtle floating flowers
            gsap.utils.toArray('.sc-4 .flower-rain-item').forEach((el, i) => {
                gsap.to(el, {
                    y: -(i + 1) * 40,
                    x: Math.sin(i * 1.5) * 20,
                    rotation: (i % 2 === 0 ? 1 : -1) * 30,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.sc-4',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.5,
                    },
                })
            })

            // Bloom/Pop for parallax flowers
            gsap.from('.sc-4 .parallax-dot', {
                scale: 0,
                opacity: 0,
                duration: 1.2,
                stagger: {
                    amount: 1.5,
                    from: "random"
                },
                ease: "elastic.out(1, 0.75)",
                scrollTrigger: {
                    trigger: ".sc-4",
                    start: "top 60%",
                }
            })

        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={containerRef} className="scene sc-4" style={{ minHeight: '170vh', position: 'relative', overflow: 'hidden' }}>
            {/* Parallax depth layers (faux 3D) — MORE flowers */}
            <div className="parallax-layer parallax-layer--far" aria-hidden="true">
                <div className="parallax-dot" style={{ left: '10%', top: '20%' }}>✿</div>
                <div className="parallax-dot" style={{ left: '30%', top: '45%' }}>❀</div>
                <div className="parallax-dot" style={{ left: '55%', top: '15%' }}>✿</div>
                <div className="parallax-dot" style={{ left: '80%', top: '50%' }}>❀</div>
                <div className="parallax-dot" style={{ left: '90%', top: '30%' }}>✿</div>
            </div>
            <div className="parallax-layer parallax-layer--mid" aria-hidden="true">
                <div className="parallax-dot" style={{ left: '20%', top: '35%' }}>🌸</div>
                <div className="parallax-dot" style={{ left: '45%', top: '20%' }}>🌷</div>
                <div className="parallax-dot" style={{ left: '65%', top: '55%' }}>🌸</div>
                <div className="parallax-dot" style={{ left: '85%', top: '25%' }}>✦</div>
                <div className="parallax-dot" style={{ left: '15%', top: '65%' }}>💐</div>
            </div>
            <div className="parallax-layer parallax-layer--near" aria-hidden="true">
                <div className="parallax-dot parallax-dot--lg" style={{ left: '15%', top: '55%' }}>🌷</div>
                <div className="parallax-dot parallax-dot--lg" style={{ left: '40%', top: '70%' }}>🌹</div>
                <div className="parallax-dot parallax-dot--lg" style={{ left: '70%', top: '40%' }}>🌹</div>
                <div className="parallax-dot parallax-dot--lg" style={{ left: '85%', top: '65%' }}>🌺</div>
                <div className="parallax-dot parallax-dot--lg" style={{ left: '55%', top: '80%' }}>💮</div>
            </div>

            {/* Flower rain — floating overlay */}
            <div className="flower-rain" aria-hidden="true">
                {['🌸', '🌷', '💐', '🌹', '🌺', '✿', '❀', '🌻', '💮', '🏵️'].map((f, i) => (
                    <span
                        key={i}
                        className="flower-rain-item"
                        style={{
                            left: `${5 + i * 9.5}%`,
                            top: `${20 + (i % 3) * 25}%`,
                            fontSize: `${0.8 + Math.random() * 0.8}rem`,
                            opacity: 0.3 + Math.random() * 0.3,
                        }}
                    >{f}</span>
                ))}
            </div>

            {/* Stop-motion strip — film-style memory flash */}
            <div className="stopmotion-strip" aria-hidden="true">
                <div className="stopmotion-grain" />
                <div className="stopmotion-frames">
                    {STOP_FRAMES.map((frame, i) => (
                        <div
                            key={i}
                            className={`stopmotion-frame ${i === activeFrame ? 'stopmotion-frame--active' : ''}`}
                        >
                            <span className="stopmotion-frame__emoji">{frame.emoji}</span>
                            <span className="stopmotion-frame__label">{frame.label}</span>
                        </div>
                    ))}
                </div>
                {/* Film strip holes */}
                <div className="stopmotion-holes stopmotion-holes--top">
                    {[...Array(8)].map((_, i) => <span key={i} className="stopmotion-hole" />)}
                </div>
                <div className="stopmotion-holes stopmotion-holes--bottom">
                    {[...Array(8)].map((_, i) => <span key={i} className="stopmotion-hole" />)}
                </div>
            </div>

            {/* Doodle decorations */}
            <div className="doodle-container" style={{ position: 'absolute', right: '5%', top: '10%' }}>
                <DoodleArrow trigger=".sc-4" startAt="top 70%" />
            </div>
            <div className="doodle-container" style={{ position: 'absolute', left: '5%', bottom: '15%' }}>
                <DoodleSparkle trigger=".sc-4" startAt="30% center" />
            </div>

            <div className="scene-inner">
                <p className="t-poetic" style={{ whiteSpace: 'pre-line' }}>
                    {t(strings.gardenText)}
                </p>
            </div>
        </section>
    )
}
