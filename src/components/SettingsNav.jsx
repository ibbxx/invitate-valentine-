/**
 * SettingsNav.jsx — Top navigation with settings toggles
 * Categories: #11 Animated Icons, #27 Neumorphic Effect
 *
 * Toggles: Music, Reduced Motion, Language (ID/EN), Meme Mode
 * Icons animate on toggle. Neumorphic pill styling.
 */

import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function SettingsNav() {
    const { lang, setLang, memeMode, setMemeMode, reducedMotion, setReducedMotion, musicOn, setMusicOn } = useApp()
    const [open, setOpen] = useState(false)

    return (
        <nav className="settings-nav" aria-label="Settings">
            {/* Gear toggle button */}
            <button
                className={`settings-nav__gear ${open ? 'settings-nav__gear--open' : ''}`}
                onClick={() => setOpen(!open)}
                aria-label="Toggle settings panel"
                aria-expanded={open}
            >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
            </button>

            {/* Settings panel */}
            <div className={`settings-panel ${open ? 'settings-panel--open' : ''}`}>
                {/* Music */}
                <div className="settings-row">
                    <span className="settings-label">
                        <span className={`settings-icon ${musicOn ? 'settings-icon--active' : ''}`}>♫</span>
                        {lang === 'id' ? 'Musik' : 'Music'}
                    </span>
                    <button
                        className={`toggle-pill ${musicOn ? 'toggle-pill--on' : ''}`}
                        onClick={() => setMusicOn(!musicOn)}
                        role="switch"
                        aria-checked={musicOn}
                        aria-label="Toggle music"
                    >
                        <span className="toggle-pill__knob" />
                    </button>
                </div>

                {/* Reduced Motion */}
                <div className="settings-row">
                    <span className="settings-label">
                        <span className="settings-icon">✦</span>
                        {lang === 'id' ? 'Gerakan' : 'Motion'}
                    </span>
                    <button
                        className={`toggle-pill ${!reducedMotion ? 'toggle-pill--on' : ''}`}
                        onClick={() => setReducedMotion(!reducedMotion)}
                        role="switch"
                        aria-checked={!reducedMotion}
                        aria-label="Toggle motion"
                    >
                        <span className="toggle-pill__knob" />
                    </button>
                </div>

                {/* Language */}
                <div className="settings-row">
                    <span className="settings-label">
                        <span className="settings-icon">🌐</span>
                        {lang === 'id' ? 'Bahasa' : 'Language'}
                    </span>
                    <button
                        className="lang-toggle"
                        onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
                        aria-label={`Switch to ${lang === 'en' ? 'Indonesian' : 'English'}`}
                    >
                        {lang === 'en' ? 'EN' : 'ID'}
                    </button>
                </div>

                {/* Meme Mode */}
                <div className="settings-row">
                    <span className="settings-label">
                        <span className="settings-icon">😏</span>
                        {lang === 'id' ? 'Mode Meme' : 'Meme Mode'}
                    </span>
                    <button
                        className={`toggle-pill ${memeMode ? 'toggle-pill--on' : ''}`}
                        onClick={() => setMemeMode(!memeMode)}
                        role="switch"
                        aria-checked={memeMode}
                        aria-label="Toggle meme mode"
                    >
                        <span className="toggle-pill__knob" />
                    </button>
                </div>
            </div>
        </nav>
    )
}
