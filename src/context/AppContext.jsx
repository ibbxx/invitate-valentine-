/**
 * AppContext.jsx — Global app state via React Context.
 * Manages: language, memeMode, reducedMotion, musicOn, performanceMode
 * All persisted to localStorage.
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AppContext = createContext(null)

function getStored(key, fallback) {
    try {
        const v = localStorage.getItem(`valentine-${key}`)
        if (v === null) return fallback
        if (v === 'true') return true
        if (v === 'false') return false
        return v
    } catch {
        return fallback
    }
}

function setStored(key, value) {
    try { localStorage.setItem(`valentine-${key}`, String(value)) } catch { }
}

export function AppProvider({ children }) {
    const [lang, setLangState] = useState(() => getStored('lang', 'en'))
    // Meme Mode merged: always true
    const memeMode = true
    const [reducedMotion, setReducedMotionState] = useState(() => {
        // Respect system preference first
        if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            return true
        }
        return getStored('reducedMotion', false)
    })
    const [musicOn, setMusicOnState] = useState(() => getStored('music', false))
    const [perfMode, setPerfModeState] = useState(() => getStored('perfMode', false))

    // Triggered memes tracking
    const [triggeredMemes, setTriggeredMemes] = useState(new Set())

    const [rsvpStatus, setRsvpStatus] = useState('pending') // pending, yes, no
    const [datePlan, setDatePlan] = useState({ date: null, activity: null })

    const setLang = useCallback((v) => { setLangState(v); setStored('lang', v) }, [])
    // setMemeMode removed/noop
    const setMemeMode = () => { }
    const setReducedMotion = useCallback((v) => { setReducedMotionState(v); setStored('reducedMotion', v) }, [])
    const setMusicOn = useCallback((v) => { setMusicOnState(v); setStored('music', v) }, [])
    const setPerfMode = useCallback((v) => { setPerfModeState(v); setStored('perfMode', v) }, [])

    const triggerMeme = useCallback((id) => {
        setTriggeredMemes(prev => new Set(prev).add(id))
    }, [])

    // Helper to get text in current language
    const t = useCallback((obj) => {
        if (!obj) return ''
        if (typeof obj === 'string') return obj
        return obj[lang] || obj.en || ''
    }, [lang])

    const value = {
        lang, setLang,
        memeMode, setMemeMode,
        reducedMotion, setReducedMotion,
        musicOn, setMusicOn,
        perfMode, setPerfMode,
        triggeredMemes, triggerMeme,
        rsvpStatus, setRsvpStatus,
        datePlan, setDatePlan,
        t,
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
    const ctx = useContext(AppContext)
    if (!ctx) throw new Error('useApp must be inside AppProvider')
    return ctx
}
