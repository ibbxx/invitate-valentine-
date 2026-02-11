/**
 * App.jsx — Root application component
 *
 * Layers: Preloader → Canvas (3D) → Overlay (HTML)
 */

import { Canvas } from '@react-three/fiber'
import { Suspense, useState, useCallback } from 'react'
import Experience from './components/Experience'
import Overlay from './components/Overlay'
import Preloader from './components/Preloader'
import AudioManager from './components/AudioManager'
import FloatingControls from './components/FloatingControls'
import CollaborativeSparkles from './components/CollaborativeSparkles'
import ArView from './components/ArView'
import FlowerExplosion from './components/FlowerExplosion'
import GrainOverlay from './components/GrainOverlay' // New cinematic grain

import ErrorBoundary from './components/ErrorBoundary'

function App() {
  const [loaded, setLoaded] = useState(false)
  const [showAR, setShowAR] = useState(false)
  const [introExplosion, setIntroExplosion] = useState(false)
  const handleLoaded = useCallback(() => {
    setLoaded(true)
  }, [])

  const handleStart = useCallback(() => {
    setIntroExplosion(true)
    setTimeout(() => setIntroExplosion(false), 3000)
  }, [])

  return (
    <>
      <GrainOverlay />
      <FlowerExplosion active={introExplosion} />

      {/* Loading screen */}
      {!loaded && <Preloader onComplete={handleLoaded} onStart={handleStart} />}

      {/* Realtime Shared Sparkles */}
      <CollaborativeSparkles />

      {/* Optional AR View */}
      {showAR && <ArView onClose={() => setShowAR(false)} />}

      {/* Floating Controls (Language, Audio, Meme, AR) */}
      <FloatingControls onToggleAR={() => setShowAR(true)} />

      {/* Fixed 3D scene layer */}
      <div className="canvas-layer" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.6s ease' }}>
        <ErrorBoundary>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 10], fov: 40, near: 0.1, far: 100 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            style={{ background: 'transparent' }}
          >
            <Suspense fallback={null}>
              <Experience />
            </Suspense>
          </Canvas>
        </ErrorBoundary>
      </div>

      {/* Scrollable HTML layer */}
      {loaded && <Overlay />}

      {/* Procedural Audio System */}
      <AudioManager started={loaded} />
    </>
  )
}

export default App
