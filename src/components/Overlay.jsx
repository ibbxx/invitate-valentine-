/**
 * Overlay.jsx — Master scroll container orchestrating 8 scenes
 * Category: #2 Scrollytelling
 *
 * Wraps all scene components. Sets up the master ScrollTrigger
 * that drives scrollState.progress for the 3D scene.
 * Also handles fast-scroll meme detection.
 */

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from './scrollStore'
import { useApp } from '../context/AppContext'
import Scene1Hero from './scenes/Scene1Hero'
import Scene2Seed from './scenes/Scene2Seed'
import Scene3Bloom from './scenes/Scene3Bloom'
import Scene4Garden from './scenes/Scene4Garden'
import Scene5Horizontal from './scenes/Scene5Horizontal'
import Scene6Helpers from './scenes/Scene6Helpers'
import Scene7Letter from './scenes/Scene7Letter'
import Scene8Finale from './scenes/Scene8Finale'

gsap.registerPlugin(ScrollTrigger)

export default function Overlay() {
    const containerRef = useRef(null)
    const { memeMode, triggerMeme } = useApp()
    const lastScrollTime = useRef(Date.now())
    const lastProgress = useRef(0)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Master scroll → 3D scene progress
            ScrollTrigger.create({
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.3,
                onUpdate: (self) => {
                    scrollState.progress = self.progress

                    // Fast-scroll meme detection
                    if (memeMode) {
                        const now = Date.now()
                        const dt = now - lastScrollTime.current
                        const dp = Math.abs(self.progress - lastProgress.current)
                        if (dt < 300 && dp > 0.08) {
                            triggerMeme('scroll-fast')
                        }
                        lastScrollTime.current = now
                        lastProgress.current = self.progress
                    }
                },
            })
        }, containerRef)

        return () => ctx.revert()
    }, [memeMode, triggerMeme])

    return (
        <div ref={containerRef} className="scroll-layer" id="scroll-container">
            <Scene1Hero />
            <Scene2Seed />
            <Scene3Bloom />
            <Scene4Garden />
            <Scene5Horizontal />
            <Scene6Helpers />
            <Scene7Letter />
            <Scene8Finale />
        </div>
    )
}
