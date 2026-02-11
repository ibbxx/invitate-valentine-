/**
 * Scene6Helpers.jsx — "The Little Helpers"
 * Categories: #13 Character Animations (light sprites in 3D layer),
 *             #5 Collaborative Animations, #12 Microinteractions
 *
 * Text appears. CollabSparkles area for visitor interaction.
 * Light sprites are rendered in the 3D layer (Experience.jsx).
 */

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../../context/AppContext'
import { strings } from '../../content/strings'
import CollabSparkles from '../CollabSparkles'

export default function Scene6Helpers() {
    const { t } = useApp()

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.sc-6 .t-poetic', {
                scrollTrigger: {
                    trigger: '.sc-6',
                    start: 'top 70%',
                    end: 'top 35%',
                    scrub: 1,
                },
                y: 50,
                opacity: 0,
            })

            gsap.to('.sc-6 .t-poetic', {
                scrollTrigger: {
                    trigger: '.sc-6',
                    start: '55% center',
                    end: '75% center',
                    scrub: 1,
                },
                y: -30,
                opacity: 0,
            })

            // Collab area fades in
            gsap.from('.sc-6 .collab-sparkles', {
                scrollTrigger: {
                    trigger: '.sc-6',
                    start: 'top 60%',
                    end: 'top 35%',
                    scrub: 1,
                },
                opacity: 0,
                y: 30,
            })
        })

        return () => ctx.revert()
    }, [])

    return (
        <section className="scene sc-6" style={{ minHeight: '160vh' }}>
            <div className="scene-inner">
                <p className="t-poetic" style={{ whiteSpace: 'pre-line' }}>
                    {t(strings.helpersText)}
                </p>

                {/* Collaborative sparkles area */}
                <div style={{ marginTop: '2rem', position: 'relative', minHeight: '200px' }}>
                    <CollabSparkles />
                </div>
            </div>
        </section>
    )
}
