/**
 * FloatingControls.jsx — Global quick toggles
 * Location: Bottom-Left (Language) & Bottom-Right (Audio/Meme)
 */
import { useApp } from '../context/AppContext'
import { strings } from '../content/strings'

export default function FloatingControls({ onToggleAR }) {
    const { lang, setLang, memeMode, setMemeMode, musicOn, setMusicOn, t } = useApp()

    return (
        <>
            {/* Bottom Left: Language */}
            <div className="floating-lang" style={{ position: 'fixed', bottom: '20px', left: '20px', zIndex: 999 }}>
                <button
                    onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
                    className="btn-glass"
                    style={{
                        padding: '8px 16px', borderRadius: '30px',
                        background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255,255,255,0.4)', color: 'white',
                        fontSize: '0.9rem', cursor: 'pointer'
                    }}
                >
                    {lang === 'en' ? 'EN / ID' : 'ID / EN'}
                </button>
            </div>

            {/* Bottom Right: Tools */}
            <div className="floating-tools" style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 999, display: 'flex', gap: '10px' }}>
                {/* Audio Toggle with Animated SVG */}
                <button
                    onClick={() => setMusicOn(!musicOn)}
                    className="btn-glass btn-icon"
                    aria-label="Toggle Sound"
                    title={musicOn ? 'Mute' : 'Unmute'}
                    style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        background: musicOn ? 'var(--rose)' : 'rgba(255,255,255,0.2)',
                        border: '1px solid rgba(255,255,255,0.4)', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer'
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {musicOn ? (
                            <>
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" opacity="0.9" />
                                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                            </>
                        ) : (
                            <>
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="transparent" />
                                <line x1="23" y1="9" x2="17" y2="15" />
                                <line x1="17" y1="9" x2="23" y2="15" />
                            </>
                        )}
                    </svg>
                </button>



                {/* AR Toggle with Animated SVG */}
                <button
                    onClick={onToggleAR}
                    className="btn-glass btn-icon"
                    aria-label="Open AR Mode"
                    title="AR Experience"
                    style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        background: 'rgba(255,255,255,0.2)',
                        border: '1px solid rgba(255,255,255,0.4)', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer'
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="4 7 4 4 20 4 20 7" />
                        <line x1="9" y1="20" x2="15" y2="20" />
                        <line x1="12" y1="4" x2="12" y2="20" />
                    </svg>
                </button>
            </div>
        </>
    )
}
