/**
 * Scene7Letter.jsx — "Love Letter" + Gift Box + Photo Reveal
 * Categories: #26 Hover Effects, #27 Neumorphic, #28 Glassmorphic,
 *             #29 Claymorphic, #30 Flipbook, #16 Mixed Media
 *
 * Glassmorphic letter with line-by-line reveal,
 * Gift box that opens to reveal photo flipbook (peak emotional moment).
 */

import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../../context/AppContext'
import { strings } from '../../content/strings'
import GiftBox from '../GiftBox'
import PhotoFlipbook from '../PhotoFlipbook'
import { DoodleStar, DoodleRose, DoodleHeart } from '../SVGDoodles'

export default function Scene7Letter() {
    const { t, memeMode } = useApp()
    const [giftOpened, setGiftOpened] = useState(false)
    const [neuToggle, setNeuToggle] = useState(false)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Letter card entrance — glassmorphic scale-up
            gsap.from('.sc-7 .letter-card', {
                scrollTrigger: {
                    trigger: '.sc-7',
                    start: 'top 65%',
                    end: 'top 30%',
                    scrub: 1,
                },
                y: 80,
                opacity: 0,
                scale: 0.9,
            })

            // Flower border bloom
            gsap.from('.letter-flower-border span', {
                scrollTrigger: {
                    trigger: '.sc-7 .letter-card',
                    start: 'top 60%',
                },
                scale: 0,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "back.out(2)"
            })

            // Line-by-line reveal
            document.querySelectorAll('.sc-7 .letter-line').forEach((line, i) => {
                gsap.to(line, {
                    scrollTrigger: {
                        trigger: '.sc-7',
                        start: `${18 + i * 5}% center`,
                        end: `${26 + i * 5}% center`,
                        scrub: 1,
                    },
                    opacity: 1,
                    y: 0,
                })
            })

            // Signature
            gsap.to('.sc-7 .letter-sig', {
                scrollTrigger: {
                    trigger: '.sc-7',
                    start: '48% center',
                    end: '55% center',
                    scrub: 1,
                },
                opacity: 1,
            })

            // Gift intro text
            gsap.from('.sc-7 .gift-intro', {
                scrollTrigger: {
                    trigger: '.sc-7',
                    start: '55% center',
                    end: '63% center',
                    scrub: 1,
                },
                y: 40,
                opacity: 0,
            })

            // Gift box entrance
            gsap.from('.sc-7 .gift-box-wrapper', {
                scrollTrigger: {
                    trigger: '.sc-7',
                    start: '60% center',
                    end: '70% center',
                    scrub: 1,
                },
                y: 60,
                opacity: 0,
                scale: 0.85,
            })
        })

        return () => ctx.revert()
    }, [])

    return (
        <section className="scene sc-7" style={{ minHeight: '300vh' }}>
            <div className="scene-inner" style={{
                position: 'sticky',
                top: '50%',
                transform: 'translateY(-50%)',
            }}>
                {/* Glassmorphic Love Letter — cat #28 */}
                {!giftOpened && (
                    <div className="letter-card">
                        {/* Flower border */}
                        <div className="letter-flower-border" aria-hidden="true">
                            <span>🌹</span><span>🌸</span><span>❀</span><span>🌷</span><span>🌹</span>
                        </div>

                        {/* Claymorphic sticker (always visible now) — cat #29 */}
                        <div className="clay-sticker" aria-hidden="true">
                            <span>💌</span>
                        </div>

                        <p className="letter-line">{t(strings.letterRecipient)},</p>
                        {strings.letterLines.map((line, i) => (
                            <p className="letter-line" key={i}>{t(line)}</p>
                        ))}
                        <p className="letter-sig">— {t(strings.letterSign)} ♥</p>
                    </div>
                )}

                {/* Neumorphic quote card — cat #27 */}
                {!giftOpened && (
                    <div className="neumorphic-card" style={{ marginTop: '1.5rem' }}>
                        <p className="neumorphic-quote">
                            “Love is not about how much you say 'I love you', but how much you prove that it's true.”
                        </p>
                        <div className="neumorphic-toggle-group">
                            <span className="neumorphic-toggle-label">❤️ Read aloud</span>
                            <button
                                className={`neumorphic-toggle ${neuToggle ? 'neumorphic-toggle--on' : ''}`}
                                onClick={() => setNeuToggle(!neuToggle)}
                                aria-label="Toggle read aloud"
                            >
                                <span className="neumorphic-toggle__knob" />
                            </button>
                        </div>
                    </div>
                )}

                {/* Gift intro + box */}
                {!giftOpened && (
                    <>
                        <p className="gift-intro t-poetic" style={{ marginTop: '2rem' }}>
                            {t(strings.giftIntro)}
                        </p>

                        {/* Doodle decorations */}
                        <div className="doodle-container doodle-container--center" style={{ marginTop: '0.5rem' }}>
                            <DoodleStar trigger=".sc-7" startAt="60% center" />
                        </div>
                        <div className="doodle-container" style={{ position: 'absolute', left: '5%', top: '20%' }}>
                            <DoodleRose trigger=".sc-7" startAt="top 70%" />
                        </div>
                        <div className="doodle-container" style={{ position: 'absolute', right: '5%', top: '40%' }}>
                            <DoodleHeart trigger=".sc-7" startAt="25% center" />
                        </div>

                        <GiftBox onOpen={() => setGiftOpened(true)} />
                    </>
                )}

                {/* Scattered rose petals background */}
                <div className="rose-petals-bg" aria-hidden="true">
                    {['🌹', '🌺', '🌸', '❀', '✿', '🌷', '❀', '🌹', '🌺', '🌸'].map((p, i) => (
                        <span key={i} className="rose-petal-scattered" style={{
                            left: `${5 + (i * 9) % 90}%`,
                            top: `${10 + (i * 17) % 80}%`,
                            animationDelay: `${i * 0.3}s`,
                            opacity: 0.15 + Math.random() * 0.15,
                        }}>{p}</span>
                    ))}
                </div>

                {/* Photo Flipbook (revealed after gift opens) */}
                <PhotoFlipbook visible={giftOpened} />
            </div>
        </section>
    )
}
