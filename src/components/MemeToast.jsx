/**
 * MemeToast.jsx — Subtle glassmorphic meme toast overlays
 * Only visible when Meme Mode is enabled.
 * Shows 3-5 moments triggered by scroll/interaction events.
 */

import { useState, useEffect, useCallback } from 'react'
import { useApp } from '../context/AppContext'
import { memes } from '../content/memes'

export default function MemeToast() {
    const { memeMode, lang, triggeredMemes } = useApp()
    const [visibleToast, setVisibleToast] = useState(null)
    const [hiding, setHiding] = useState(false)

    useEffect(() => {
        if (!memeMode || triggeredMemes.size === 0) return

        // Find the most recently triggered meme that hasn't been shown
        const latest = memes.find(m => triggeredMemes.has(m.id) && m.id !== visibleToast?.id)
        if (!latest) return

        const text = lang === 'id' ? latest.textId : latest.textEn

        setVisibleToast({ id: latest.id, text, style: latest.style })
        setHiding(false)

        // Auto-hide after 3.5 seconds
        const timer = setTimeout(() => {
            setHiding(true)
            setTimeout(() => setVisibleToast(null), 500)
        }, 3500)

        return () => clearTimeout(timer)
    }, [triggeredMemes, memeMode, lang])

    if (!memeMode || !visibleToast) return null

    return (
        <div className={`meme-toast ${hiding ? 'meme-toast--hide' : ''} meme-toast--${visibleToast.style}`}>
            <span className="meme-toast__text">{visibleToast.text}</span>
        </div>
    )
}
