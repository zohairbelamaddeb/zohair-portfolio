import { useEffect, useRef } from 'react'

// Fait apparaître son contenu en douceur quand il entre dans l'écran (au scroll).
// `delay` (en secondes) permet d'échelonner plusieurs éléments côte à côte.
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        element.classList.add('is-visible')
        // Une fois affiché, on retire le délai pour que le survol reste instantané
        setTimeout(() => { element.style.transitionDelay = '' }, 1000)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -50px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </Tag>
  )
}
