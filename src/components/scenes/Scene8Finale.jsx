/**
 * Scene8Finale.jsx — "Happily, Here & Now"
 *
 * Interaksi Yes/No yang playful tapi non-coercive:
 * - "No" dodge infinite (meme mode), bounded ≤24px, springy
 * - Fisher-Yates shuffle: pesan unik tanpa repeat sampai habis
 * - Setelah 6x No: hint Serious Mode + long-press 1.5s → modal
 * - Reduced Motion: wiggle + glow, tanpa dodge
 * - "Yes" → konfetti hati + DatePlanner
 */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../../context/AppContext'
import { strings } from '../../content/strings'
import DatePlanner from '../DatePlanner'
import FlowerExplosion from '../FlowerExplosion'

/* ── Utilitas: Fisher-Yates Shuffle ── */
function shuffleArray(arr) {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
            ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
}

/* ── Bangun weighted pool berdasarkan rarity ── */
function buildWeightedPool(reactions) {
    const pool = []
    reactions.forEach((r, idx) => {
        // rarity 1 → 3 kali, rarity 2 → 2 kali, rarity 3 → 1 kali
        const weight = r.rarity ? (4 - r.rarity) : 1
        for (let w = 0; w < weight; w++) pool.push(idx)
    })
    return shuffleArray(pool)
}

/* ── Hati konfetti ── */
function ConfettiHearts({ count = 24 }) {
    return (
        <div className="confetti-container" aria-hidden="true">
            {Array.from({ length: count }).map((_, i) => (
                <span
                    key={i}
                    className="confetti-heart-piece"
                    style={{
                        '--ch-x': `${Math.random() * 100}%`,
                        '--ch-delay': `${Math.random() * 0.8}s`,
                        '--ch-size': `${10 + Math.random() * 18}px`,
                        '--ch-drift': `${(Math.random() - 0.5) * 120}px`,
                        '--ch-rot': `${Math.random() * 360}deg`,
                    }}
                >
                    {['💖', '💗', '✨', '🌸', '💕'][i % 5]}
                </span>
            ))}
        </div>
    )
}

export default function Scene8Finale() {
    const { t, lang, rsvpStatus, setRsvpStatus, reducedMotion, memeMode, triggerMeme } = useApp()

    // ── State No loop ──
    const [noCount, setNoCount] = useState(0)
    const [noStyle, setNoStyle] = useState({})
    const [reaction, setReaction] = useState(null)
    const [showSticker, setShowSticker] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [showLongPressModal, setShowLongPressModal] = useState(false)
    const [longPressProgress, setLongPressProgress] = useState(0)
    const [showConfetti, setShowConfetti] = useState(false)
    const [showExplosion, setShowExplosion] = useState(false)

    // Fisher-Yates pool
    const [pool, setPool] = useState(() => buildWeightedPool(strings.noReactions))
    const [poolIdx, setPoolIdx] = useState(0)

    // Refs
    const noRef = useRef(null)
    const playAreaRef = useRef(null)
    const longPressTimer = useRef(null)
    const longPressInterval = useRef(null)
    const stickerRef = useRef(null)

    // Batas area dodge
    const PLAY_W = 300 // Max width on desktop, clamped on mobile via CSS
    const PLAY_H = 300 // Increased height for more running space
    const BTN_W = 140
    const BTN_H = 50

    // ── Ambil pesan berikutnya dari pool ──
    const getNextReaction = useCallback(() => {
        let currentPool = pool
        let currentIdx = poolIdx

        // Kalau habis, reshuffle
        if (currentIdx >= currentPool.length) {
            currentPool = buildWeightedPool(strings.noReactions)
            currentIdx = 0
            setPool(currentPool)
        }

        const reactionIndex = currentPool[currentIdx]
        setPoolIdx(currentIdx + 1)
        return strings.noReactions[reactionIndex]
    }, [pool, poolIdx])

    // ── Handle klik No ──
    const handleNo = useCallback(() => {
        const count = noCount + 1
        setNoCount(count)

        // 1. Ambil pesan unik
        const msg = getNextReaction()
        setReaction(msg)
        setShowSticker(true)

        // 2. Dodge logic (unless reduced motion)
        if (!reducedMotion) {
            const maxX = (PLAY_W - BTN_W) / 2
            const maxY = (PLAY_H - BTN_H) / 2
            const dx = (Math.random() - 0.5) * 2 * Math.min(60, maxX) // More aggressive
            const dy = (Math.random() - 0.5) * 2 * Math.min(60, maxY)
            setNoStyle({
                transform: `translate(${dx}px, ${dy}px)`,
                transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)', // Faster
            })
        } else {
            if (noRef.current) {
                noRef.current.classList.add('no-wiggle-anim')
                setTimeout(() => noRef.current?.classList.remove('no-wiggle-anim'), 600)
            }
        }

        triggerMeme('no-dodge')
    }, [noCount, getNextReaction, reducedMotion, triggerMeme])

    // ── Long-press handlers (aktif setelah 6x No) ──
    const startLongPress = useCallback(() => {
        if (noCount < 6) return
        setLongPressProgress(0)
        let progress = 0
        longPressInterval.current = setInterval(() => {
            progress += 2
            setLongPressProgress(Math.min(progress, 100))
        }, 30)
        longPressTimer.current = setTimeout(() => {
            clearInterval(longPressInterval.current)
            setLongPressProgress(0)
            setShowLongPressModal(true)
        }, 1500)
    }, [noCount, memeMode])

    const cancelLongPress = useCallback(() => {
        clearTimeout(longPressTimer.current)
        clearInterval(longPressInterval.current)
        setLongPressProgress(0)
    }, [])

    // ── Handle Yes ──
    const handleYes = useCallback(() => {
        setRsvpStatus('yes')
        setShowConfetti(true)
        setShowExplosion(true)
        setShowModal(false)
        setShowLongPressModal(false)
        triggerMeme('yes-clicked')
    }, [setRsvpStatus, triggerMeme])

    // ── Handle confirm No ──
    const handleConfirmNo = useCallback(() => {
        setRsvpStatus('no')
        setShowModal(false)
        setShowLongPressModal(false)
    }, [setRsvpStatus])

    // ── Animasi stiker reaksi ──
    useEffect(() => {
        if (showSticker && stickerRef.current) {
            gsap.fromTo(stickerRef.current,
                { scale: 0, opacity: 0, y: 20 },
                {
                    scale: 1, opacity: 1, y: 0,
                    duration: 0.5,
                    ease: 'back.out(2)',
                    onComplete: () => {
                        // Micro-bounce setelah muncul
                        gsap.to(stickerRef.current, {
                            scale: 1.1, duration: 0.15, yoyo: true, repeat: 1,
                            ease: 'power2.inOut'
                        })
                    }
                }
            )
            const timer = setTimeout(() => setShowSticker(false), 2500)
            return () => clearTimeout(timer)
        }
    }, [showSticker, reaction])

    // ── Tampilan setelah jawab Yes ──
    if (rsvpStatus === 'yes') {
        return (
            <section className="scene sc-8" aria-label="Date Planner">
                <div className="scene-content sc8-content">
                    {showConfetti && <ConfettiHearts />}
                    <FlowerExplosion active={showExplosion} />
                    <p className="yes-celebration-msg">{t(strings.yesMessage)}</p>
                    <DatePlanner />
                </div>
            </section>
        )
    }

    // ── Tampilan setelah jawab No (respectful) ──
    if (rsvpStatus === 'no') {
        return (
            <section className="scene sc-8" aria-label="Response">
                <div className="scene-content sc8-content">
                    <p className="no-respectful-msg" style={{ whiteSpace: 'pre-line' }}>
                        {t(strings.noMessage)}
                    </p>
                </div>
            </section>
        )
    }

    // ── Tampilan utama: pertanyaan + tombol ──
    return (
        <section className="scene sc-8" aria-label="Valentine Question">
            <div className="scene-content sc8-content">

                {/* Judul */}
                <h2 className="finale-title-text">{strings.finaleTitle}</h2>
                <p className="finale-sub-text">{strings.finaleSub}</p>

                {/* Pertanyaan */}
                <h3 className="finale-question">{strings.questionText}</h3>

                {/* Area reaksi stiker */}
                <div className="no-reaction-area" aria-live="polite">
                    {showSticker && reaction && (
                        <div ref={stickerRef} className="no-sticker-bubble">
                            <span className="no-sticker-emoji" aria-hidden="true">
                                {strings.reactionSticker}
                            </span>
                            <span className="no-sticker-shimmer" aria-hidden="true" />
                            <p className="no-sticker-text">{t(reaction)}</p>
                        </div>
                    )}
                </div>

                {/* Tombol area */}
                <div
                    ref={playAreaRef}
                    className="no-play-area"
                    style={{ width: PLAY_W, height: PLAY_H }}
                    role="group"
                    aria-label="Answer buttons"
                >
                    {/* Tombol Yes */}
                    <button
                        className="btn-clay btn-clay--yes"
                        onClick={handleYes}
                        aria-label="Yes, be my Valentine"
                    >
                        {strings.yesBtn}
                    </button>

                    {/* Tombol No */}
                    <button
                        ref={noRef}
                        className={`btn-clay btn-clay--no ${reducedMotion ? 'no-glow-pulse' : ''}`}
                        style={noStyle}
                        onClick={handleNo}
                        onTouchStart={startLongPress}
                        onTouchEnd={cancelLongPress}
                        onMouseDown={startLongPress}
                        onMouseUp={cancelLongPress}
                        onMouseLeave={cancelLongPress}
                        aria-label="No, decline Valentine"
                    >
                        {strings.noBtn}
                        {/* Ring progress buat long-press */}
                        {longPressProgress > 0 && (
                            <svg className="long-press-ring" viewBox="0 0 40 40" aria-hidden="true">
                                <circle
                                    cx="20" cy="20" r="18"
                                    fill="none"
                                    stroke="var(--rose)"
                                    strokeWidth="2"
                                    strokeDasharray={`${longPressProgress * 1.13} 113`}
                                    transform="rotate(-90 20 20)"
                                />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Hint Serious Mode (muncul setelah 6x No di meme mode) */}
                {noCount >= 6 && memeMode && (
                    <p className="serious-hint" aria-live="polite">
                        {t(strings.seriousModeHint)}
                    </p>
                )}

                {/* ══ Modal: konfirmasi No (non meme mode) ══ */}
                {showModal && (
                    <div
                        className="no-modal-overlay"
                        onClick={() => setShowModal(false)}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Confirm your answer"
                    >
                        <div className="no-modal-card" onClick={e => e.stopPropagation()}>
                            <h4 className="no-modal-title">{t(strings.confirmTitle)}</h4>
                            <div className="no-modal-buttons">
                                <button className="btn-clay btn-clay--ghost" onClick={handleConfirmNo}>
                                    {t(strings.confirmKeepNo)}
                                </button>
                                <button className="btn-clay btn-clay--yes" onClick={handleYes}>
                                    {t(strings.confirmSwitchYes)}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* ══ Modal: long-press confirm (meme mode, setelah 6x) ══ */}
                {showLongPressModal && (
                    <div
                        className="no-modal-overlay"
                        onClick={() => setShowLongPressModal(false)}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Confirm your answer"
                    >
                        <div className="no-modal-card" onClick={e => e.stopPropagation()}>
                            <h4 className="no-modal-title">{t(strings.longPressModal.title)}</h4>
                            <div className="no-modal-buttons">
                                <button className="btn-clay btn-clay--ghost" onClick={handleConfirmNo}>
                                    {t(strings.longPressModal.keepNo)}
                                </button>
                                <button className="btn-clay btn-clay--yes" onClick={handleYes}>
                                    {t(strings.longPressModal.changeYes)}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}
