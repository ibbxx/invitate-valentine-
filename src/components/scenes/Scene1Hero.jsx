/**
 * Scene1Hero.jsx — "Once upon a Valentine"
 * Categories: #4 Expressive Typography, #10 Animated Logo, #23 Hero Section
 *             #18 Animated Gradients, #24 Loading Skeleton
 *
 * Full-screen hero with Staggered Kinetic Typography.
 * - Entrance: Letters bloom (scale+rotate+blur) sequence.
 * - Interaction: Mouse move parallax for depth.
 * - Decorations: Floating doodles around title.
 * - Action: "Start Journey" button.
 */

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../../context/AppContext'
import { strings } from '../../content/strings'
import { DoodleSparkle, DoodleStar, DoodleHeart } from '../SVGDoodles'

export default function Scene1Hero() {
    const { t, reducedMotion } = useApp()
    const titleRef = useRef(null)
    const subRef = useRef(null)
    const containerRef = useRef(null)
    const contentRef = useRef(null)

    // Parallax state
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Kinetic Typography Entrance (Bloom Reveal)
            const titleEl = titleRef.current
            if (titleEl && !titleEl.hasAttribute('data-split')) {
                const text = titleEl.textContent
                titleEl.innerHTML = ''
                titleEl.setAttribute('data-split', 'true')

                // Wrap letters in spans for stagger
                text.split('').forEach((char) => {
                    const span = document.createElement('span')
                    span.textContent = char === '\n' ? '' : char
                    if (char === '\n') {
                        titleEl.appendChild(document.createElement('br'))
                    } else {
                        span.className = 'hero-letter'
                        if (char === ' ') span.innerHTML = '&nbsp;'
                        titleEl.appendChild(span)
                    }
                })

                // Animate In (Bloom Effect)
                if (!reducedMotion) {
                    gsap.set('.hero-letter', {
                        display: 'inline-block',
                        transformOrigin: 'center center'
                    })

                    gsap.fromTo('.hero-letter',
                        {
                            scale: 0,
                            rotate: (i) => i % 2 === 0 ? -15 : 15,
                            filter: 'blur(10px)',
                            opacity: 0,
                            y: 20
                        },
                        {
                            scale: 1,
                            rotate: 0,
                            filter: 'blur(0px)',
                            opacity: 1,
                            y: 0,
                            stagger: 0.04,
                            duration: 1.4,
                            ease: 'elastic.out(1, 0.5)',
                            delay: 0.2
                        }
                    )
                } else {
                    gsap.from(titleEl, { opacity: 0, duration: 1, delay: 0.2 })
                }
            }

            // 2. Subtitle Fade In + Slide
            gsap.from(subRef.current, {
                y: 30,
                opacity: 0,
                duration: 1.5,
                ease: 'power3.out',
                delay: 1.2
            })

            // 3. Button Reveal
            gsap.from('.hero-cta', {
                scale: 0.8,
                opacity: 0,
                duration: 1,
                ease: 'back.out(1.7)',
                delay: 1.6
            })

            // 4. Doodles Pop In
            if (!reducedMotion) {
                gsap.from('.hero-doodle', {
                    scale: 0,
                    opacity: 0,
                    duration: 1,
                    ease: 'elastic.out(1, 0.5)',
                    stagger: 0.1,
                    delay: 1
                })
            }

            // 5. Scroll Exit (Cinematic Blur)
            gsap.to('.hero-content', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                },
                y: -150,
                opacity: 0,
                filter: 'blur(10px)',
                scale: 0.9
            })

        }, containerRef)

        return () => ctx.revert()
    }, [reducedMotion])

    // Mouse Move Parallax Logic
    const handleMouseMove = (e) => {
        if (reducedMotion) return
        const x = (e.clientX / window.innerWidth - 0.5) * 20
        const y = (e.clientY / window.innerHeight - 0.5) * 20
        setMousePos({ x, y })
    }

    const scrollToStart = () => {
        const nextScene = document.querySelector('.sc-2')
        if (nextScene) {
            nextScene.scrollIntoView({ behavior: 'smooth' })
        }
    }

    const titleText = t(strings.heroTitle)

    return (
        <section
            ref={containerRef}
            className="scene sc-1"
            style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseMove={handleMouseMove}
        >
            <div
                ref={contentRef}
                className="scene-inner hero-content"
                style={{
                    transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
                    transition: 'transform 0.1s ease-out'
                }}
            >
                {/* Decorative Doodles */}
                <div className="hero-decorations" aria-hidden="true">
                    <DoodleSparkle className="hero-doodle" style={{ position: 'absolute', top: '-40px', left: '-20px', transform: 'rotate(-15deg)' }} trigger=".sc-1" startAt="top center" />
                    <DoodleStar className="hero-doodle" style={{ position: 'absolute', top: '10px', right: '-30px', transform: 'scale(0.8)' }} trigger=".sc-1" startAt="top center" />
                    <DoodleHeart className="hero-doodle" style={{ position: 'absolute', bottom: '-50px', left: '10%', opacity: 0.3 }} trigger=".sc-1" startAt="top center" />
                    <DoodleSparkle className="hero-doodle" style={{ position: 'absolute', bottom: '20px', right: '10%', width: '20px' }} trigger=".sc-1" startAt="top center" />
                </div>

                {/* Animated heart logo — pulses on hover */}
                <div className="hero-logo" aria-hidden="true" style={{ marginBottom: '2rem' }}>
                    <svg viewBox="0 0 64 64" width="80" height="80" className="hero-heart-svg">
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                        <path
                            d="M32 56 C16 44 4 34 4 22 C4 12 12 4 22 4 C27 4 31 7 32 10 C33 7 37 4 42 4 C52 4 60 12 60 22 C60 34 48 44 32 56Z"
                            fill="var(--rose)"
                            filter="url(#glow)"
                        />
                    </svg>
                </div>

                <h1 ref={titleRef} className="t-story-title" style={{ whiteSpace: 'pre-line', perspective: '1000px', fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1.1 }}>
                    {titleText}
                </h1>

                <p ref={subRef} className="t-story-sub" style={{ marginTop: '1.5rem', maxWidth: '500px', marginInline: 'auto', fontSize: '1.2rem', opacity: 0.9 }}>
                    {t(strings.heroSub)}
                </p>

                {/* Call to Action Button */}
                <button
                    className="hero-cta btn-clay"
                    onClick={scrollToStart}
                    style={{ marginTop: '3rem', padding: '1rem 2.5rem', fontSize: '1.1rem' }}
                >
                    Start Journey ✨
                </button>
            </div>

            {/* Subtle Scroll Hint */}
            <div className="scroll-hint" style={{ bottom: '2rem' }}>
                <span className="scroll-hint__label" style={{ opacity: 0.6 }}>{t(strings.scrollHint)}</span>
                <div className="scroll-hint__line" style={{ height: '30px' }} />
            </div>
        </section>
    )
}

