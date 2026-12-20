import { useEffect, useRef, useState } from 'react'
import { NAV_LINKS } from '../../data/navigation'
import { profile } from '../../data/profile'
import LanguageSwitch from './LanguageSwitch'
import ThemeSwitch from './ThemeSwitch'

// Fine barre de progression de lecture, tout en haut de la page
function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const update = () => {
      const page = document.documentElement
      const scrollable = page.scrollHeight - page.clientHeight || 1
      barRef.current.style.transform = `scaleX(${page.scrollTop / scrollable})`
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return <div ref={barRef} className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent" />
}

export default function Navbar({ dark, onToggleTheme, lang, onChangeLang }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const cvClass = 'glow rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white'

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-page/80 backdrop-blur">
      <ScrollProgress />
      <nav aria-label="Navigation principale" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#accueil" className="text-lg font-extrabold text-accent">ZH.</a>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map(({ label, id }) => (
            <li key={id}>
              <a href={`#${id}`} className="nav-link text-sm font-medium transition hover:text-accent">{label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitch lang={lang} onChange={onChangeLang} />
          <ThemeSwitch dark={dark} onToggle={onToggleTheme} />
          {profile.cv && <a href={profile.cv} download className={cvClass}>CV</a>}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:hidden dark:border-slate-700"
          >
            ☰
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="border-t border-edge px-5 py-3 md:hidden">
          {NAV_LINKS.map(({ label, id }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm hover:bg-slate-100 dark:hover:bg-slate-900">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
