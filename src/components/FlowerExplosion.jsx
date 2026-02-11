import { createPortal } from 'react-dom'

const FLOWERS = ['🌸', '🌹', '🌺', '🌻', '🌼', '🌷', '💐', '🍃', '💖', '💗', '✨']

export default function FlowerExplosion({ active }) {
    if (!active) return null

    // Generate ~60 particles
    const particles = Array.from({ length: 60 }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2
        // Distance: 60 to 120 vmin
        const moveDist = 60 + Math.random() * 60
        // Use custom properties for CSS
        const style = {
            '--fp-x': `${Math.cos(angle) * moveDist}vmin`,
            '--fp-y': `${Math.sin(angle) * moveDist}vmin`,
            '--fp-r': `${Math.random() * 720 - 360}deg`,
            '--fp-size': `${1.5 + Math.random() * 2.5}rem`,
            animationDelay: `${Math.random() * 0.2}s`,
            left: '50%',
            top: '50%'
        }
        const char = FLOWERS[Math.floor(Math.random() * FLOWERS.length)]
        return { id: i, style, char }
    })

    return createPortal(
        <div className="flower-explosion-container">
            {particles.map(p => (
                <span key={p.id} className="flower-piece" style={p.style}>
                    {p.char}
                </span>
            ))}
        </div>,
        document.body
    )
}
