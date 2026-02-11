/**
 * CollaborativeSparkles.jsx — Real-time shared love
 * Uses Supabase Realtime if keys exist, otherwise falls back to local demo.
 */
import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@supabase/supabase-js'

// Initialize Supabase only if env vars are present
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY
const supabase = (supabaseUrl && supabaseKey)
    ? createClient(supabaseUrl, supabaseKey)
    : null

export default function CollaborativeSparkles() {
    const [sparkles, setSparkles] = useState([])

    // Add sparkle (Local + Broadcast)
    const addSparkle = useCallback((x, y) => {
        const newSparkle = { id: Math.random(), x, y, color: getRandomColor() }

        // 1. Show locally immediately
        setSparkles(prev => [...prev, newSparkle])

        // 2. Broadcast if connected
        if (supabase) {
            const channel = supabase.channel('room1')
            channel.send({
                type: 'broadcast',
                event: 'sparkle',
                payload: newSparkle
            })
        }
    }, [])

    // Listen for incoming
    useEffect(() => {
        if (!supabase) return

        const channel = supabase.channel('room1')
        channel
            .on('broadcast', { event: 'sparkle' }, ({ payload }) => {
                setSparkles(prev => [...prev, payload])
            })
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [])

    // Clean up old sparkles
    useEffect(() => {
        const interval = setInterval(() => {
            setSparkles(prev => prev.filter(s => Math.random() > 0.1)) // Slowly fade out logic simplified
            if (sparkles.length > 20) setSparkles(prev => prev.slice(5)) // Cap max
        }, 1000)
        return () => clearInterval(interval)
    }, [sparkles.length])

    // Handle click to add
    useEffect(() => {
        const handleClick = (e) => {
            // Only add if clicking on background (not buttons)
            if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
                addSparkle(e.clientX, e.clientY)
            }
        }
        window.addEventListener('click', handleClick)
        return () => window.removeEventListener('click', handleClick)
    }, [addSparkle])

    return (
        <div className="sparkle-layer" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999 }}>
            {sparkles.map(s => (
                <div
                    key={s.id}
                    className="collab-sparkle"
                    style={{
                        position: 'absolute',
                        left: s.x,
                        top: s.y,
                        color: s.color,
                        animation: 'sparkleFade 1.5s forwards'
                    }}
                >
                    ✨
                </div>
            ))}
            <style>{`
                @keyframes sparkleFade {
                    0% { transform: scale(0) rotate(0deg); opacity: 1; }
                    50% { transform: scale(1.5) rotate(180deg); opacity: 0.8; }
                    100% { transform: scale(0) rotate(360deg); opacity: 0; }
                }
                .collab-sparkle { font-size: 1.5rem; text-shadow: 0 0 10px currentColor; }
            `}</style>
        </div>
    )
}

function getRandomColor() {
    const colors = ['#ff69b4', '#ffd700', '#87ceeb', '#ff4500', '#da70d6']
    return colors[Math.floor(Math.random() * colors.length)]
}
