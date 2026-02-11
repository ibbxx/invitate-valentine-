/**
 * ArView.jsx — Lightweight AR Experience
 * Uses getUserMedia to show camera feed with overlaid 3D flower (CSS).
 */
import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'

export default function ArView({ onClose }) {
    const { t } = useApp()
    const videoRef = useRef(null)
    const [hasPermission, setHasPermission] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        // Request camera
        async function startCamera() {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' }
                })
                if (videoRef.current) {
                    videoRef.current.srcObject = stream
                }
                setHasPermission(true)
            } catch (err) {
                console.error("AR Error:", err)
                setError("Camera access denied. Using simulation mode.")
                setHasPermission(false)
            }
        }
        startCamera()

        return () => {
            // Cleanup stream
            if (videoRef.current && videoRef.current.srcObject) {
                videoRef.current.srcObject.getTracks().forEach(track => track.stop())
            }
        }
    }, [])

    return (
        <div className="ar-overlay" style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            background: 'black', zIndex: 2000, display: 'flex', flexDirection: 'column'
        }}>
            {/* Camera Feed */}
            {hasPermission ? (
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            ) : (
                <div className="ar-simulation" style={{
                    width: '100%', height: '100%',
                    background: 'linear-gradient(45deg, #1a1a2e, #16213e)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <p style={{ color: 'white', opacity: 0.7 }}>{error || "Simulation Mode"}</p>
                </div>
            )}

            {/* Overlays */}
            <button
                onClick={onClose}
                className="btn-close-ar"
                style={{
                    position: 'absolute', top: '20px', right: '20px',
                    background: 'rgba(0,0,0,0.5)', color: 'white',
                    border: 'none', borderRadius: '50%', width: '40px', height: '40px',
                    fontSize: '1.2rem', cursor: 'pointer', zIndex: 2001
                }}
            >
                ✕
            </button>

            {/* Virtual Object (CSS 3D Flower) */}
            <div className="ar-object" style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                animation: 'float 3s ease-in-out infinite'
            }}>
                <div style={{ fontSize: '5rem', filter: 'drop-shadow(0 0 20px gold)' }}>
                    🌺
                </div>
                <div style={{
                    color: 'white', textShadow: '0 2px 4px black',
                    marginTop: '1rem', textAlign: 'center', fontFamily: 'cursive'
                }}>
                    For You
                </div>
            </div>

            {/* Instructions */}
            <div className="ar-instructions" style={{
                position: 'absolute', bottom: '40px', left: 0, width: '100%',
                textAlign: 'center', color: 'white', textShadow: '0 2px 4px black'
            }}>
                <p>Point your camera at the world 🌍</p>
            </div>
        </div>
    )
}
