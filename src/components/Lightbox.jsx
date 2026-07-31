import { useCallback, useEffect, useState } from 'react'
import { X } from 'lucide-react'

const TRANSITION_MS = 200

export const Lightbox = ({ image, onClose }) => {
  const [visible, setVisible] = useState(false)
  const [naturalSize, setNaturalSize] = useState(null)

  const handleClose = useCallback(() => {
    setVisible(false)
    setTimeout(onClose, TRANSITION_MS)
  }, [onClose])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = requestAnimationFrame(() => setVisible(true))

    return () => {
      document.body.style.overflow = previousOverflow
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = e => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleClose])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleClose}
    >
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close"
        className="absolute top-4 right-4 border-0 bg-transparent p-2 text-white/80 transition-colors hover:text-white"
      >
        <X className="h-7 w-7" />
      </button>
      <img
        src={image.src}
        alt={image.alt}
        onClick={e => e.stopPropagation()}
        onLoad={e =>
          setNaturalSize({ width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight })
        }
        style={
          naturalSize
            ? {
                maxWidth: `min(80vw, ${naturalSize.width}px)`,
                maxHeight: `min(80vh, ${naturalSize.height}px)`,
              }
            : { maxWidth: '80vw', maxHeight: '80vh' }
        }
        className={`rounded object-contain shadow-2xl transition-transform duration-200 ${
          visible ? 'scale-100' : 'scale-95'
        }`}
      />
    </div>
  )
}
