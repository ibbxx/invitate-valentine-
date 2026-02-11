/**
 * PhotoFlipbook.jsx — Polaroid-style photo reveal flipbook
 * Categories: #16 Mixed Media, #30 Animated Flipbooks, #31 Stop-Motion
 *
 * Photos pop up one by one with stepped timing (stop-motion feel).
 * Each card has: photo, doodle hearts, grain texture, tape corners.
 * Mobile: swipe navigation. Desktop: scroll/click arrows.
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import { useApp } from '../context/AppContext'
import { photos } from '../content/photos'

export default function PhotoFlipbook({ visible }) {
    const { lang } = useApp()
    const [currentIndex, setCurrentIndex] = useState(0)
    const touchStartX = useRef(0)
    const bookRef = useRef(null)

    // Keyboard support
    useEffect(() => {
        if (!visible) return
        const handleKd = (e) => {
            if (e.key === 'ArrowRight') next()
            if (e.key === 'ArrowLeft') prev()
        }
        window.addEventListener('keydown', handleKd)
        return () => window.removeEventListener('keydown', handleKd)
    }, [visible, currentIndex])

    const next = () => {
        if (currentIndex < photos.length) setCurrentIndex(p => p + 1)
    }
    const prev = () => {
        if (currentIndex > 0) setCurrentIndex(p => p - 1)
    }

    const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
    const handleTouchEnd = (e) => {
        const diff = touchStartX.current - e.changedTouches[0].clientX
        if (Math.abs(diff) > 50) diff > 0 ? next() : prev()
    }

    if (!visible) return null

    // End card (Summary / Message)
    const showEndCard = currentIndex === photos.length

    return (
        <div
            className="flipbook-container"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            ref={bookRef}
        >
            <div className="flipbook-stage">
                {/* Render photos in reverse order for correct Z-stacking (last on bottom) */}
                {photos.map((photo, i) => {
                    const isFlipped = i < currentIndex
                    // Stacking: If flipped, stack on left. If not, stack on right.
                    // Z-index: The closer to the current page, the higher.
                    const zIndex = isFlipped ? i : (photos.length - i)

                    const caption = lang === 'id' ? photo.captionId : photo.captionEn

                    return (
                        <div
                            key={photo.id}
                            className={`flip-page ${isFlipped ? 'flipped' : ''}`}
                            style={{
                                zIndex: zIndex,
                                transform: `translateZ(-${Math.abs(i - currentIndex) * 2}px)` // Subtle depth
                            }}
                            onClick={() => isFlipped ? prev() : next()}
                        >
                            <div className="flip-page__front">
                                <div className="polaroid-frame">
                                    <span className="tape tape--tl" />
                                    <span className="tape tape--tr" />
                                    <div className="polaroid-photo">
                                        <img src={photo.src} alt="Memory" draggable={false} />
                                        <div className="polaroid-grain" />
                                    </div>
                                    <div className="polaroid-caption">
                                        <p>{caption}</p>
                                        <span className="polaroid-date">{photo.date}</span>
                                    </div>
                                    <svg className="polaroid-doodle" viewBox="0 0 100 100">
                                        <path d="M10,10 Q30,5 50,10" stroke="rgba(0,0,0,0.1)" fill="none" />
                                    </svg>
                                </div>
                            </div>

                            {/* Back of the page (texture) */}
                            <div className="flip-page__back">
                                <div className="paper-texture" />
                            </div>
                        </div>
                    )
                })}

                {/* End Card / Call to Action */}
                <div
                    className={`flip-page flip-end-card ${currentIndex === photos.length ? 'active' : ''}`}
                    style={{ zIndex: 0 }}
                >
                    <div className="polaroid-frame end-msg">
                        <p>And so many more<br />memories to come...</p>
                        <button className="btn-restart" onClick={() => setCurrentIndex(0)}>↺ Replay</button>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="flipbook-controls">
                <button onClick={prev} disabled={currentIndex === 0} aria-label="Previous">←</button>
                <span className="page-count">{Math.min(currentIndex + 1, photos.length)} / {photos.length}</span>
                <button onClick={next} disabled={currentIndex === photos.length} aria-label="Next">→</button>
            </div>
        </div>
    )
}

