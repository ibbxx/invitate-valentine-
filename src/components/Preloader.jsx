/**
 * Preloader.jsx — Heart-pulse loading animation + skeleton screen
 * Categories: #24 Loading Skeletons, #25 Loading Animations
 *
 * Shows a pulsing heart + skeleton bars while the app initializes.
 * Waits for user to click "Enter Story" to unlock audio context.
 */

import { useState, useEffect } from 'react'

export default function Preloader({ onComplete, onStart }) {
    const [progress, setProgress] = useState(0)
    const [hiding, setHiding] = useState(false)
    const [ready, setReady] = useState(false)

    useEffect(() => {
        // Simulate loading progress
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval)
                    setReady(true)
                    return 100
                }
                return prev + Math.random() * 15 + 5
            })
        }, 120)

        return () => clearInterval(interval)
    }, [])

    const handleEnter = () => {
        onStart?.() // Trigger immediate effect (explosion)
        setHiding(true)
        setTimeout(() => onComplete?.(), 600)
    }

    return (
        <div className={`preloader ${hiding ? 'preloader--hide' : ''}`}>
            {/* Pulsing heart */}
            <div className="preloader__heart">
                <svg viewBox="0 0 64 64" width="64" height="64">
                    <path
                        d="M32 56 C16 44 4 34 4 22 C4 12 12 4 22 4 C27 4 31 7 32 10 C33 7 37 4 42 4 C52 4 60 12 60 22 C60 34 48 44 32 56Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="preloader__heart-path"
                    />
                </svg>
            </div>

            {/* Skeleton lines */}
            {!ready && (
                <div className="preloader__skeleton">
                    <div className="skeleton-line skeleton-line--long" />
                    <div className="skeleton-line skeleton-line--med" />
                    <div className="skeleton-line skeleton-line--short" />
                </div>
            )}

            {/* Progress text or Enter button */}
            <div className="preloader__text">
                {!ready ? (
                    `${Math.min(Math.round(progress), 100)}%`
                ) : (
                    <button className="btn-magic" onClick={handleEnter} style={{ pointerEvents: 'auto' }}>
                        Enter Story ✦
                    </button>
                )}
            </div>
        </div>
    )
}
