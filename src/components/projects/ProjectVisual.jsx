import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PROJECT_ART } from '../../data/projectArt'

// Visuel d'un projet, présenté comme une capture d'écran encadrée (format 16/10) :
//  - aucune image   → illustration générée (projectArt.js)
//  - une ou plusieurs images → image principale + miniatures cliquables s'il y en a plusieurs
// `badge` : élément affiché en haut à droite de l'image (ex. le statut du projet).
export default function ProjectVisual({ project, badge = null, imageFit = 'cover' }) {
  const [current, setCurrent] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const lightboxRef = useRef(null)
  const lightboxImageRef = useRef(null)
  const sourceElementRef = useRef(null)
  const imageAnimationRef = useRef(null)
  const backdropAnimationRef = useRef(null)
  const closeTimerRef = useRef(null)
  const closingRef = useRef(false)
  const { images, art, name, mockup } = project
  const hasImages = images.length > 0

  useEffect(() => {
    if (!lightboxOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowRight') setCurrent((index) => (index + 1) % images.length)
      if (event.key === 'ArrowLeft') setCurrent((index) => (index - 1 + images.length) % images.length)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [images.length, lightboxOpen])

  const closeLightbox = () => {
    if (closingRef.current) return
    const imageAnimation = imageAnimationRef.current
    const backdropAnimation = backdropAnimationRef.current
    if (!imageAnimation || !backdropAnimation || imageAnimation.playState === 'idle') {
      setLightboxOpen(false)
      return
    }

    closingRef.current = true
    imageAnimation.reverse()
    backdropAnimation.reverse()
    closeTimerRef.current = window.setTimeout(() => {
      closingRef.current = false
      setLightboxOpen(false)
    }, 380)
  }

  const showImage = (index, event) => {
    if (lightboxOpen) return
    sourceElementRef.current = event.currentTarget
    setCurrent(index)
    closingRef.current = false
    setLightboxOpen(true)
  }

  useLayoutEffect(() => {
    if (!lightboxOpen) return undefined

    const image = lightboxImageRef.current
    const backdrop = lightboxRef.current
    const source = sourceElementRef.current
    if (!image || !backdrop || !source) return undefined

    const sourceRect = source.getBoundingClientRect()
    const imageRect = image.getBoundingClientRect()
    const translateX = sourceRect.left + sourceRect.width / 2 - imageRect.left - imageRect.width / 2
    const translateY = sourceRect.top + sourceRect.height / 2 - imageRect.top - imageRect.height / 2
    const scaleX = sourceRect.width / imageRect.width
    const scaleY = sourceRect.height / imageRect.height
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) return undefined

    const timing = { duration: 360, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'both' }
    imageAnimationRef.current = image.animate([
      { transform: `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})` },
      { transform: 'translate(0, 0) scale(1, 1)' },
    ], timing)
    backdropAnimationRef.current = backdrop.animate([
      { opacity: 0, backdropFilter: 'blur(0px)' },
      { opacity: 1, backdropFilter: 'blur(18px)' },
    ], timing)

    return () => {
      window.clearTimeout(closeTimerRef.current)
      imageAnimationRef.current?.cancel()
      backdropAnimationRef.current?.cancel()
      imageAnimationRef.current = null
      backdropAnimationRef.current = null
    }
  }, [lightboxOpen])

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-edge shadow-xl">
        {hasImages ? (
          <button
            type="button"
            onClick={(event) => showImage(current, event)}
            aria-label={`Agrandir ${name}, image ${current + 1}`}
            className="size-full cursor-zoom-in"
          >
            <img
              src={images[current]}
              alt={name}
              className={`size-full ${imageFit === 'contain' ? 'bg-slate-100 object-contain dark:bg-slate-900' : 'object-cover object-top'}`}
            />
          </button>
        ) : (
          <svg
            viewBox="0 0 400 220"
            preserveAspectRatio="xMidYMid slice"
            className="size-full"
            role="img"
            aria-label={`Aperçu du projet ${name}`}
            dangerouslySetInnerHTML={{ __html: PROJECT_ART[art] }}
          />
        )}
        {badge && <div className="absolute right-3 top-3">{badge}</div>}
        {mockup && (
          <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
            Aperçu illustratif
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={(event) => showImage(index, event)}
              aria-label={`${name} — image ${index + 1}`}
              aria-pressed={index === current}
              className={`h-12 w-20 cursor-zoom-in overflow-hidden rounded-lg border-2 transition ${index === current ? 'border-accent' : 'border-transparent opacity-70'}`}
            >
              <img src={src} alt="" className="size-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && hasImages && createPortal(
        <div
          data-project-lightbox
          role="dialog"
          aria-modal="true"
          aria-label={`${name} — image ${current + 1} sur ${images.length}`}
          onClick={(event) => event.target === event.currentTarget && closeLightbox()}
          ref={lightboxRef}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-0 backdrop-blur-xl"
        >
          <button
            type="button"
            autoFocus
            onClick={closeLightbox}
            aria-label="Fermer l’image agrandie"
            className="absolute right-4 top-4 z-10 rounded-full bg-slate-950/85 px-4 py-2 text-xl text-white shadow-lg ring-1 ring-white/30 hover:bg-slate-800"
          >
            ✕
          </button>
          {images.length > 1 && (
            <button
              type="button"
              onClick={() => setCurrent((index) => (index - 1 + images.length) % images.length)}
              aria-label="Image précédente"
              className="absolute left-3 z-10 rounded-full bg-slate-950/85 px-4 py-3 text-2xl text-white shadow-lg ring-1 ring-white/30 hover:bg-slate-800 sm:left-6"
            >
              ‹
            </button>
          )}
          <img ref={lightboxImageRef} src={images[current]} alt={`${name} — image ${current + 1}`} className="h-[94vh] w-[95vw] object-contain" />
          {images.length > 1 && (
            <button
              type="button"
              onClick={() => setCurrent((index) => (index + 1) % images.length)}
              aria-label="Image suivante"
              className="absolute right-3 z-10 rounded-full bg-slate-950/85 px-4 py-3 text-2xl text-white shadow-lg ring-1 ring-white/30 hover:bg-slate-800 sm:right-6"
            >
              ›
            </button>
          )}
          <span className="absolute bottom-4 rounded-full bg-slate-950/85 px-3 py-1 text-sm text-white shadow-lg ring-1 ring-white/30">
            {current + 1} / {images.length}
          </span>
        </div>,
        document.body,
      )}
    </div>
  )
}
