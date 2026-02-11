/**
 * YesNoInteraction.jsx — Fair, playful Valentine question
 * NO dark patterns. Both buttons always clickable.
 *
 * - "No" gently moves <= 24px on first hover (skipped if reduced motion)
 * - If "No" clicked: confirmation modal with both options working
 * - Yes outcome: heart particle celebration
 * - No outcome: respectful calm message
 */

import { useState, useRef, useCallback } from 'react'
import { useApp } from '../context/AppContext'
import { strings } from '../content/strings'

export default function YesNoInteraction({ onOutcome }) {
    const { t, reducedMotion } = useApp()
    const [outcome, setOutcome] = useState(null) // 'yes' | 'no' | null
    const [showConfirm, setShowConfirm] = useState(false)
    const [noDodgeCount, setNoDodgeCount] = useState(0)
    const [noDodgeStyle, setNoDodgeStyle] = useState({})
    const noRef = useRef(null)

    const handleYes = useCallback(() => {
        setOutcome('yes')
        setShowConfirm(false)
        onOutcome?.('yes')
    }, [onOutcome])

    const handleNoClick = useCallback(() => {
        setShowConfirm(true)
    }, [])

    const handleConfirmNo = useCallback(() => {
        setOutcome('no')
        setShowConfirm(false)
        onOutcome?.('no')
    }, [onOutcome])

    const handleNoHover = useCallback(() => {
        if (reducedMotion) return
        if (noDodgeCount >= 1) return // Only dodge once
        setNoDodgeCount(1)
        const dx = (Math.random() - 0.5) * 48 // max 24px in either direction
        const dy = (Math.random() - 0.5) * 24
        setNoDodgeStyle({ transform: `translate(${dx}px, ${dy}px)`, transition: 'transform 0.3s ease-out' })
    }, [reducedMotion, noDodgeCount])

    // ── Outcome: Yes celebration ──
    if (outcome === 'yes') {
        return (
            <div className="yesno-outcome yesno-outcome--yes">
                <div className="celebration-hearts" aria-hidden="true">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <span
                            key={i}
                            className="celebration-heart"
                            style={{
                                '--ch-x': `${Math.random() * 100}%`,
                                '--ch-delay': `${Math.random() * 0.6}s`,
                                '--ch-size': `${12 + Math.random() * 20}px`,
                            }}
                        >♥</span>
                    ))}
                </div>
                <p className="yesno-message yesno-message--yes">{t(strings.yesMessage)}</p>
            </div>
        )
    }

    // ── Outcome: No (respectful) ──
    if (outcome === 'no') {
        return (
            <div className="yesno-outcome yesno-outcome--no">
                <p className="yesno-message yesno-message--no" style={{ whiteSpace: 'pre-line' }}>
                    {t(strings.noMessage)}
                </p>
            </div>
        )
    }

    return (
        <div className="yesno">
            <h3 className="yesno__question">{t(strings.questionText)}</h3>

            <div className="yesno__buttons">
                <button className="btn-magic btn-magic--yes" onClick={handleYes}>
                    {t(strings.yesBtn)}
                </button>
                <button
                    ref={noRef}
                    className="btn-magic btn-magic--no"
                    onClick={handleNoClick}
                    onMouseEnter={handleNoHover}
                    style={noDodgeStyle}
                >
                    {t(strings.noBtn)}
                </button>
            </div>

            {/* Confirmation Modal */}
            {showConfirm && (
                <div className="confirm-modal-overlay" onClick={() => setShowConfirm(false)}>
                    <div className="confirm-modal" onClick={e => e.stopPropagation()}>
                        <h4 className="confirm-modal__title">{t(strings.confirmTitle)}</h4>
                        <div className="confirm-modal__buttons">
                            <button className="btn-magic" onClick={handleConfirmNo}>
                                {t(strings.confirmKeepNo)}
                            </button>
                            <button className="btn-magic btn-magic--yes" onClick={handleYes}>
                                {t(strings.confirmSwitchYes)}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
