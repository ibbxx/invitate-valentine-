/**
 * SVGDoodles.jsx — Self-drawing SVG hearts, stars, vines
 * Categories: #7 Line Animation, #8 Self-Drawing Effects, #21 Doodle Animations
 *
 * SVG elements draw themselves using stroke-dashoffset animation
 * triggered by scroll progress via GSAP.
 */

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/* ── Doodle Heart ── */
export function DoodleHeart({ className = '', trigger = '.sc-2', startAt = 'top 70%' }) {
    const pathRef = useRef(null)

    useEffect(() => {
        const path = pathRef.current
        if (!path) return
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })

        const ctx = gsap.context(() => {
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 1.5, // Duration based
                scrollTrigger: {
                    trigger,
                    start: startAt,
                    toggleActions: 'play none none none' // Play once
                },
                ease: 'power2.inOut',
            })
        })
        return () => ctx.revert()
    }, [trigger, startAt])

    return (
        <svg className={`doodle doodle-heart ${className}`} viewBox="0 0 100 100" width="60" height="60" fill="none">
            <path
                ref={pathRef}
                d="M50 88 C25 68 8 52 8 35 C8 20 18 10 30 10 C38 10 45 15 50 22 C55 15 62 10 70 10 C82 10 92 20 92 35 C92 52 75 68 50 88Z"
                stroke="var(--rose, #e8a0bf)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.6"
            />
        </svg>
    )
}

/* ── Doodle Star ── */
export function DoodleStar({ className = '', trigger = '.sc-2', startAt = 'top 60%' }) {
    const pathRef = useRef(null)

    useEffect(() => {
        const path = pathRef.current
        if (!path) return
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })

        const ctx = gsap.context(() => {
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 1.5,
                scrollTrigger: {
                    trigger,
                    start: startAt,
                    toggleActions: 'play none none none'
                },
                ease: 'power2.inOut',
            })
        })
        return () => ctx.revert()
    }, [trigger, startAt])

    return (
        <svg className={`doodle doodle-star ${className}`} viewBox="0 0 60 60" width="40" height="40" fill="none">
            <path
                ref={pathRef}
                d="M30 4 L36 22 L55 22 L40 34 L46 52 L30 42 L14 52 L20 34 L5 22 L24 22Z"
                stroke="var(--gold, #f0c987)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.5"
            />
        </svg>
    )
}

/* ── Doodle Vine (curving line) ── */
export function DoodleVine({ className = '', trigger = '.sc-2', startAt = 'top 75%' }) {
    const pathRef = useRef(null)

    useEffect(() => {
        const path = pathRef.current
        if (!path) return
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })

        const ctx = gsap.context(() => {
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 1.8,
                scrollTrigger: {
                    trigger,
                    start: startAt,
                    toggleActions: 'play none none none'
                },
                ease: 'power2.inOut',
            })
        })
        return () => ctx.revert()
    }, [trigger, startAt])

    return (
        <svg className={`doodle doodle-vine ${className}`} viewBox="0 0 50 200" width="30" height="120" fill="none">
            <path
                ref={pathRef}
                d="M25 0 C15 30 35 50 25 80 C15 110 35 130 25 160 C20 180 25 200 25 200"
                stroke="var(--green-stem, #3a6b35)"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.4"
            />
            {/* Tiny leaves */}
            <path
                ref={useRef(null)}
                d="M25 50 C30 45 38 48 32 55 M25 120 C20 115 12 118 18 125"
                stroke="var(--green-stem, #3a6b35)"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.35"
            />
        </svg>
    )
}

/* ── Helper: self-draw hook ── */
function useSelfDraw(trigger, startAt, endAt = 'bottom 40%') {
    const pathRef = useRef(null)
    useEffect(() => {
        const path = pathRef.current
        if (!path) return
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
        const ctx = gsap.context(() => {
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 1.5,
                scrollTrigger: { trigger, start: startAt, toggleActions: 'play none none none' },
                ease: 'power2.inOut',
            })
        })
        return () => ctx.revert()
    }, [trigger, startAt, endAt])
    return pathRef
}

/* ── Doodle Flower (5-petal daisy) ── */
export function DoodleFlower({ className = '', trigger = '.sc-3', startAt = 'top 70%' }) {
    const pathRef = useSelfDraw(trigger, startAt)
    return (
        <svg className={`doodle doodle-flower ${className}`} viewBox="0 0 80 80" width="50" height="50" fill="none">
            <path
                ref={pathRef}
                d="M40 20 C45 10 55 10 55 20 C55 30 40 35 40 35 C40 35 25 30 25 20 C25 10 35 10 40 20 M40 35 C45 30 55 35 50 42 C45 50 40 45 40 45 C40 45 35 50 30 42 C25 35 35 30 40 35 M40 45 L40 70 M35 55 L40 50 L45 55"
                stroke="var(--rose, #e8a0bf)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.55"
            />
        </svg>
    )
}

/* ── Doodle Arrow (Cupid's arrow through heart) ── */
export function DoodleArrow({ className = '', trigger = '.sc-4', startAt = 'top 65%' }) {
    const pathRef = useSelfDraw(trigger, startAt)
    return (
        <svg className={`doodle doodle-arrow ${className}`} viewBox="0 0 120 60" width="80" height="40" fill="none">
            <path
                ref={pathRef}
                d="M5 35 L40 20 M60 40 C50 25 40 20 40 30 C40 20 50 15 60 25 C75 40 60 50 60 40 M60 30 L115 10 M110 5 L115 10 L110 15"
                stroke="var(--rose, #e8a0bf)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.5"
            />
        </svg>
    )
}

/* ── Doodle Cloud ── */
export function DoodleCloud({ className = '', trigger = '.sc-3', startAt = 'top 75%' }) {
    const pathRef = useSelfDraw(trigger, startAt)
    return (
        <svg className={`doodle doodle-cloud ${className}`} viewBox="0 0 100 60" width="60" height="36" fill="none">
            <path
                ref={pathRef}
                d="M20 50 C5 50 5 35 15 30 C10 20 20 10 35 15 C40 5 55 5 60 15 C75 5 90 15 85 30 C95 35 95 50 80 50 Z"
                stroke="var(--lavender, #b8a9c9)"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.4"
            />
        </svg>
    )
}

/* ── Doodle Sparkle (4-point star) ── */
export function DoodleSparkle({ className = '', trigger = '.sc-5', startAt = 'top 60%', color = 'var(--gold, #f0c987)' }) {
    const pathRef = useSelfDraw(trigger, startAt)
    return (
        <svg className={`doodle doodle-sparkle ${className}`} viewBox="0 0 40 40" width="28" height="28" fill="none">
            <path
                ref={pathRef}
                d="M20 2 C20 14 20 14 20 20 M20 20 C20 26 20 26 20 38 M2 20 C14 20 14 20 20 20 M20 20 C26 20 26 20 38 20 M6 6 C14 14 14 14 20 20 M20 20 C26 26 26 26 34 34 M34 6 C26 14 26 14 20 20 M20 20 C14 26 14 26 6 34"
                stroke={color}
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.5"
            />
        </svg>
    )
}

/* ── Doodle Rose (spiral) ── */
export function DoodleRose({ className = '', trigger = '.sc-7', startAt = 'top 70%' }) {
    const pathRef = useSelfDraw(trigger, startAt)
    return (
        <svg className={`doodle doodle-rose ${className}`} viewBox="0 0 70 80" width="45" height="52" fill="none">
            <path
                ref={pathRef}
                d="M35 30 C40 25 45 30 40 35 C35 40 30 35 32 30 C34 25 42 22 45 28 C48 34 42 42 35 40 C28 38 25 30 30 25 C35 20 45 20 48 26 M35 40 L35 70 M30 55 C32 50 35 48 35 48 C35 48 38 50 40 55"
                stroke="var(--rose, #e8a0bf)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.5"
            />
        </svg>
    )
}
