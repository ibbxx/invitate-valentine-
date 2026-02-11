/**
 * CollabSparkles.jsx — Real-time collaborative sparkle hearts
 * Category: #5 Real-Time Collaborative Animations
 *
 * In "demo mode" (no Supabase keys), sparkles are purely local.
 * Click/tap anywhere in the scene area to place a sparkle heart.
 * Hearts gently float up and fade out.
 */

import { useState, useCallback, useRef, useEffect } from 'react'

export default function CollabSparkles() {
    const [sparkles, setSparkles] = useState([])
    const nextId = useRef(0)

    const addSparkle = useCallback((e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = ((e.clientX || e.touches?.[0]?.clientX || 0) - rect.left)
        const y = ((e.clientY || e.touches?.[0]?.clientY || 0) - rect.top)

        const sparkle = {
            id: nextId.current++,
            x,
            y,
            emoji: ['♥', '✦', '❀', '💫'][Math.floor(Math.random() * 4)],
            color: ['#e8a0bf', '#f0c987', '#d4c5e2', '#f8c8dc'][Math.floor(Math.random() * 4)],
        }

        setSparkles(prev => [...prev.slice(-30), sparkle]) // Max 30

        // Auto-remove after animation
        setTimeout(() => {
            setSparkles(prev => prev.filter(s => s.id !== sparkle.id))
        }, 2200)
    }, [])

    // Simulate "other visitors" in demo mode
    useEffect(() => {
        const interval = setInterval(() => {
            const fakeSparkle = {
                id: nextId.current++,
                x: 50 + Math.random() * 250,
                y: 50 + Math.random() * 200,
                emoji: ['♥', '✦', '❀'][Math.floor(Math.random() * 3)],
                color: ['#e8a0bf', '#f0c987', '#d4c5e2'][Math.floor(Math.random() * 3)],
            }
            setSparkles(prev => [...prev.slice(-30), fakeSparkle])
            setTimeout(() => {
                setSparkles(prev => prev.filter(s => s.id !== fakeSparkle.id))
            }, 2200)
        }, 3000 + Math.random() * 4000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div
            className="collab-sparkles"
            onClick={addSparkle}
            onTouchStart={addSparkle}
            role="presentation"
            aria-label="Tap to leave a sparkle"
        >
            <p className="collab-hint">✦ tap to leave a sparkle ✦</p>
            {sparkles.map(s => (
                <span
                    key={s.id}
                    className="collab-heart"
                    style={{
                        left: s.x,
                        top: s.y,
                        color: s.color,
                    }}
                >
                    {s.emoji}
                </span>
            ))}
        </div>
    )
}
