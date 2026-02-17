import { useState, useEffect, useCallback } from 'react'
import DomeGallery from './DomeGallery'
import './index.css'

// Images for the Dome Gallery - Megha's photos!
const GALLERY_IMAGES = [
    { src: '/megha1.jpg', alt: 'Beautiful moment' },
    { src: '/megha2.jpg', alt: 'Cherished' },
    { src: '/megha3.jpg', alt: 'Lovely smile' },
    { src: '/megha4.jpg', alt: 'Sweet memory' },
    { src: '/megha5.jpg', alt: 'Happiness' },
    { src: '/megha6.jpg', alt: 'Together' },
    { src: '/megha7.jpg', alt: 'Forever' },
]

// Floating Hearts Background Component
function HeartsBackground() {
    const hearts = ['💕', '💗', '💖', '💝', '❤️', '💘', '💓', '💞', '♥️']
    const sparkles = ['✨', '💫', '⭐', '🌟']

    const [floatingElements, setFloatingElements] = useState([])

    useEffect(() => {
        // Create initial hearts
        const elements = []
        for (let i = 0; i < 25; i++) {
            elements.push({
                id: i,
                emoji: hearts[Math.floor(Math.random() * hearts.length)],
                left: Math.random() * 100,
                delay: Math.random() * 8,
                duration: 6 + Math.random() * 6,
                size: 0.8 + Math.random() * 1.2,
                type: 'heart'
            })
        }
        // Add sparkles
        for (let i = 25; i < 40; i++) {
            elements.push({
                id: i,
                emoji: sparkles[Math.floor(Math.random() * sparkles.length)],
                left: Math.random() * 100,
                top: Math.random() * 100,
                delay: Math.random() * 5,
                type: 'sparkle'
            })
        }
        setFloatingElements(elements)
    }, [])

    return (
        <div className="hearts-background">
            {floatingElements.map((el) => (
                <span
                    key={el.id}
                    className={el.type}
                    style={{
                        left: `${el.left}%`,
                        top: el.type === 'sparkle' ? `${el.top}%` : undefined,
                        animationDelay: `${el.delay}s`,
                        animationDuration: el.type === 'heart' ? `${el.duration}s` : undefined,
                        fontSize: el.type === 'heart' ? `${el.size}rem` : undefined,
                    }}
                >
                    {el.emoji}
                </span>
            ))}
        </div>
    )
}

// Confetti Component
function Confetti({ active }) {
    const [pieces, setPieces] = useState([])
    const colors = ['#ff2d55', '#ffd700', '#ff6b8a', '#ffb3c6', '#ff69b4', '#ff1493']
    const shapes = ['❤️', '💖', '💗', '✨', '🌹', '💝', '💕']

    useEffect(() => {
        if (active) {
            const newPieces = []
            for (let i = 0; i < 50; i++) {
                newPieces.push({
                    id: i,
                    left: Math.random() * 100,
                    delay: Math.random() * 2,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    shape: shapes[Math.floor(Math.random() * shapes.length)],
                    rotation: Math.random() * 360
                })
            }
            setPieces(newPieces)
        }
    }, [active])

    if (!active) return null

    return (
        <div className="confetti">
            {pieces.map((piece) => (
                <span
                    key={piece.id}
                    className="confetti-piece"
                    style={{
                        left: `${piece.left}%`,
                        animationDelay: `${piece.delay}s`,
                        color: piece.color,
                        transform: `rotate(${piece.rotation}deg)`
                    }}
                >
                    {piece.shape}
                </span>
            ))}
        </div>
    )
}

// Main Page Component (Proposal Page)
function MainPage({ onYesClick }) {
    const [noBtnPosition, setNoBtnPosition] = useState({ top: null, left: null })
    const [noClickCount, setNoClickCount] = useState(0)

    const handleNoHover = useCallback(() => {
        // Keep No button within visible area (not going below or too far)
        // Using larger estimated dimensions to be safe with longer text
        const buttonWidth = 250
        const buttonHeight = 80
        const padding = 20

        // Calculate safe bounds
        const maxX = Math.max(padding, window.innerWidth - buttonWidth - padding)
        const maxY = Math.max(padding, window.innerHeight - buttonHeight - padding)

        const minX = padding
        const minY = padding

        setNoBtnPosition({
            top: Math.random() * (maxY - minY) + minY,
            left: Math.random() * (maxX - minX) + minX
        })
        setNoClickCount(prev => prev + 1)
    }, [])

    const noButtonTexts = [
        "No",
        "Are you sure? 🥺",
        "Really? 😢",
        "Think again! 💭",
        "Please? 🙏",
        "Pretty please? 🌹",
        "Just say yes! 💕",
        "You can't escape! 😈💖"
    ]

    return (
        <div className="container">
            {/* Ring Box Emoji with sparkle effects */}
            <div className="proposal-emoji">
                💍
            </div>

            <h1 className="main-title">Megha, will you be my Valentine?</h1>
            <p className="subtitle">✨ You make my heart skip a beat every single day ✨</p>

            <div className="button-container">
                <button className="yes-btn" onClick={onYesClick}>
                    Yes! 💖
                </button>
                <button
                    className="no-btn"
                    onMouseEnter={handleNoHover}
                    onTouchStart={handleNoHover}
                    style={noBtnPosition.top !== null ? {
                        position: 'fixed',
                        top: `${noBtnPosition.top}px`,
                        left: `${noBtnPosition.left}px`,
                        zIndex: 1000,
                        transition: 'all 0.3s ease'
                    } : {}}
                >
                    {noButtonTexts[Math.min(noClickCount, noButtonTexts.length - 1)]}
                </button>
            </div>
        </div>
    )
}

// Memory Page Component with Dome Gallery
function MemoryPage() {
    const [displayedText, setDisplayedText] = useState('')
    const [showCursor, setShowCursor] = useState(true)

    const loveMessage = "Megha, every moment with you feels like my favorite memory playing on repeat. You make ordinary days magical. You are my sunshine, my happiness, and my everything. I love you more than words can ever express! 💖"

    useEffect(() => {
        let i = 0
        const typeInterval = setInterval(() => {
            if (i < loveMessage.length) {
                setDisplayedText(loveMessage.slice(0, i + 1))
                i++
            } else {
                clearInterval(typeInterval)
                // Keep cursor blinking for a bit then hide
                setTimeout(() => setShowCursor(false), 3000)
            }
        }, 50)

        return () => clearInterval(typeInterval)
    }, [])

    const timelineItems = [
        {
            title: "The First Moment ✨",
            description: "The day we first met — The moment everything started and my world changed forever."
        },
        {
            title: "Endless Conversations 💬",
            description: "Our first long conversation that never felt long. Time flew by because I was with you."
        },
        {
            title: "Realization 💝",
            description: "The day I realized you mean the world to me. You became my everything."
        }
    ]

    return (
        <div className="memory-page">
            {/* Celebration Header */}
            <div className="celebration-header">
                <span className="celebration-emoji">🎉💖🎉</span>
                <h1 className="memory-title">Yay! Our Memories Together</h1>
            </div>

            {/* Love Letter with Typewriter Effect */}
            <div className="love-letter-section">
                <p className="typewriter">
                    {displayedText}
                    {showCursor && <span className="cursor"></span>}
                </p>
            </div>

            {/* Timeline */}
            <div className="timeline-section">
                <h2 className="section-title">Our Beautiful Story ✨</h2>
                <div className="timeline">
                    {timelineItems.map((item, index) => (
                        <div key={index} className="timeline-item">
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Dome Gallery Section */}
            <div className="gallery-section">
                <h2 className="section-title">Our Photo Gallery 📸</h2>
                <div className="dome-gallery-wrapper">
                    <DomeGallery
                        images={GALLERY_IMAGES}
                        fit={0.8}
                        minRadius={600}
                        maxVerticalRotationDeg={0}
                        segments={34}
                        dragDampening={2}
                        grayscale={false}
                        overlayBlurColor="#1a0a0f"
                        imageBorderRadius="20px"
                        openedImageBorderRadius="30px"
                    />
                </div>
            </div>

            {/* Footer */}
            <footer className="footer">
                Made with all my love for Megha <span>❤️</span>
            </footer>
        </div>
    )
}

// Main App Component
function App() {
    const [showMemoryPage, setShowMemoryPage] = useState(false)
    const [showConfetti, setShowConfetti] = useState(false)

    const handleYesClick = () => {
        setShowConfetti(true)
        // Small delay before showing memory page for dramatic effect
        setTimeout(() => {
            setShowMemoryPage(true)
        }, 500)
    }

    // Background music (optional - commented out for auto-play policies)
    useEffect(() => {
        // Create audio element
        const audio = new Audio('https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav')
        audio.loop = true
        audio.volume = 0.3

        // Try to play on user interaction
        const playAudio = () => {
            audio.play().catch(() => {
                // Autoplay prevented, that's okay
            })
            document.removeEventListener('click', playAudio)
        }
        document.addEventListener('click', playAudio)

        return () => {
            audio.pause()
            document.removeEventListener('click', playAudio)
        }
    }, [])

    return (
        <>
            <HeartsBackground />
            <Confetti active={showConfetti} />

            {!showMemoryPage ? (
                <MainPage onYesClick={handleYesClick} />
            ) : (
                <MemoryPage />
            )}
        </>
    )
}

export default App
