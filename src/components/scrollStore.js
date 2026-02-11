/**
 * scrollStore.js
 *
 * Mutable global object for sharing scroll progress between
 * the HTML overlay (GSAP ScrollTrigger) and Three.js scene.
 * Using a plain object avoids React re-renders on every scroll tick,
 * which is critical for smooth 60fps in Three.js useFrame.
 *
 * progress: 0 → 1 across the full scroll height
 */
export const scrollState = { progress: 0 }
