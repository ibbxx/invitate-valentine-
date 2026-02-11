/**
 * AudioManager.jsx — Procedural Ethereal Soundtrack
 * Categories: #6 Ambient Background Motion (Audio equivalent)
 *
 * Generates a warm, "Pixar-like" ambient drone using Web Audio API.
 * No external files required.
 *
 * - Technic: 3 Oscillators (Sine/Triangle) with slow LFO modulation.
 * - Chords: Major 7th/9th pad (Root, 3rd, 5th, 7th, 9th).
 * - Filters: Low-pass filter sweeping slowly.
 */

import { useEffect, useRef, useState } from 'react'
import { useApp } from '../context/AppContext'

export default function AudioManager({ started }) {
    const { musicOn } = useApp()
    const audioCtxRef = useRef(null)
    const masterGainRef = useRef(null)
    const oscillatorsRef = useRef([])
    const [isMuted, setIsMuted] = useState(!musicOn)

    // Notes for a warm Major 9th pad (Eb Major: Eb3, G3, Bb3, D4, F4)
    // Frequencies: Eb3=155.56, G3=196.00, Bb3=233.08, D4=293.66, F4=349.23
    const notes = [155.56, 196.00, 233.08, 293.66, 349.23]

    useEffect(() => {
        if (started && !audioCtxRef.current) {
            initAudio()
        }
    }, [started])

    useEffect(() => {
        if (masterGainRef.current) {
            // Smooth fade for mute/unmute
            const now = audioCtxRef.current.currentTime
            const targetVol = musicOn ? 0.3 : 0
            masterGainRef.current.gain.setTargetAtTime(targetVol, now, 0.5)
            setIsMuted(!musicOn)
        }
    }, [musicOn])

    const initAudio = () => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext
            const ctx = new AudioContext()
            audioCtxRef.current = ctx

            const masterGain = ctx.createGain()
            masterGain.gain.value = 0 // Start silent, fade in
            masterGain.connect(ctx.destination)
            masterGainRef.current = masterGain

            // Create oscillators for the pad
            notes.forEach((freq, i) => {
                // Main osc
                const osc = ctx.createOscillator()
                osc.type = i % 2 === 0 ? 'sine' : 'triangle'
                osc.frequency.value = freq

                // Detune slightly for "warmth" / chorus effect
                const detune = Math.random() * 10 - 5
                osc.detune.value = detune

                // Individual gain
                const gain = ctx.createGain()
                gain.gain.value = 0.15 / notes.length // Normalize volume

                // LFO for movement (Amplitude Modulation)
                const lfo = ctx.createOscillator()
                lfo.frequency.value = 0.1 + Math.random() * 0.2 // Slow breathing
                const lfoGain = ctx.createGain()
                lfoGain.gain.value = 0.05 // Subtle modulation intensity
                lfo.connect(lfoGain.gain)

                // Connections
                osc.connect(gain)
                gain.connect(masterGain)

                osc.start()
                lfo.start()

                oscillatorsRef.current.push(osc, lfo)
            })

            // Fade in
            masterGain.gain.setTargetAtTime(0.3, ctx.currentTime, 2)

        } catch (e) {
            console.warn('Web Audio API not supported', e)
        }
    }

    return null // Invisible component
}
