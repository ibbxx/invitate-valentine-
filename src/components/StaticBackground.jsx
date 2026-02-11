/**
 * StaticBackground.jsx
 *Fallback for when WebGL fails.
 * Renders a CSS gradient + SVG stars/flowers to maintain the vibe.
 */

import { useRef, useEffect } from 'react'
import { scrollState } from './scrollStore' // Assuming this is available

export default function StaticBackground() {
    const bgRef = useRef()

    useEffect(() => {
        let rafId
        const update = () => {
            if (bgRef.current) {
                const p = scrollState.progress
                // Simple color interpolation logic or hard stops
                let col1, col2

                // Palette Logic (Matching Experience.jsx)
                // S1 Night, S2 Pink, S3 Teal, S4 Gold, S5 Purple, S6 Green, S7 Crimson

                if (p < 0.12) { // Scene 1
                    col1 = '#0a0e1a'; col2 = '#0d1b2a';
                } else if (p < 0.25) { // Scene 2
                    col1 = '#3a0810'; col2 = '#ff6b6b';
                } else if (p < 0.37) { // Scene 3
                    col1 = '#002b36'; col2 = '#2aa198';
                } else if (p < 0.50) { // Scene 4
                    col1 = '#4a3b10'; col2 = '#b58900';
                } else if (p < 0.62) { // Scene 5
                    col1 = '#281a38'; col2 = '#6c71c4';
                } else if (p < 0.75) { // Scene 6
                    col1 = '#1a381a'; col2 = '#859900';
                } else { // Scene 7+
                    col1 = '#380a10'; col2 = '#dc322f';
                }

                bgRef.current.style.background = `linear-gradient(to bottom, ${col1} 0%, ${col2} 100%)`
            }
            rafId = requestAnimationFrame(update)
        }
        update()
        return () => cancelAnimationFrame(rafId)
    }, [])

    return (
        <div ref={bgRef} className="static-fallback" style={{
            position: 'fixed',
            inset: 0,
            zIndex: 0,
            background: '#0a0e1a',
            transition: 'background 1s ease', // Smooth out hard jumps if any
            pointerEvents: 'none'
        }}>
            {/* SVG Stars */}
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.5 }}>
                <defs>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>
                {Array.from({ length: 50 }).map((_, i) => (
                    <circle
                        key={i}
                        cx={`${Math.random() * 100}%`}
                        cy={`${Math.random() * 80}%`}
                        r={Math.random() * 1.5 + 0.5}
                        fill="#fff"
                        opacity={Math.random()}
                        filter="url(#glow)"
                    />
                ))}
            </svg>


            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.1\'/%3E%3C/svg%3E")',
                opacity: 0.15,
                pointerEvents: 'none',
                mixBlendMode: 'overlay'
            }} />

            <div style={{
                position: 'absolute',
                bottom: '2rem',
                width: '100%',
                textAlign: 'center',
                color: 'rgba(255,255,255,0.3)',
                fontSize: '0.8rem',
                fontFamily: 'sans-serif'
            }}>
                Graphics mode: Static (WebGL unavailable) - Dynamic Colors Active
            </div>
        </div>
    )
}
