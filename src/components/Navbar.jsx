import { useEffect, useRef, useState } from 'react'
import { P } from '../data/site'

const links = [['Accueil', 'accueil'], ['À propos', 'apropos'], ['Compétences', 'competences'], ['Projets', 'projets'], ['Parcours', 'parcours'], ['Contact', 'contact']]

<<<<<<< HEAD
export default function Navbar({ dark, toggle, lang, setLang }) {
=======
export default function Navbar({ dark, toggle }) {
>>>>>>> origin/main
  const [open, setOpen] = useState(false)
  const bar = useRef(null)
  useEffect(() => {
    const f = () => {
      const h = document.documentElement
      bar.current.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`
    }
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  const cvCls = 'glow rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white'
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#f8fbff]/80 backdrop-blur dark:bg-[#0a1022]/80">
      <div ref={bar} className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent" />
      <nav aria-label="Navigation principale" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#accueil" className="text-lg font-extrabold text-accent">ZH.</a>
        <ul className="hidden items-center gap-7 md:flex">
          {links.map(([l, id]) => <li key={id}><a href={`#${id}`} className="nl text-sm font-medium transition hover:text-accent">{l}</a></li>)}
        </ul>
<<<<<<< HEAD
        <div className="flex items-center gap-2 sm:gap-3">
          <div role="group" aria-label="Langue / Language" className="flex rounded-full border border-slate-300 p-0.5 text-xs font-bold dark:border-slate-600">
            {['fr', 'en'].map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}
                className={`rounded-full px-2.5 py-1 transition ${lang === l ? 'bg-accent text-white' : 'text-slate-500 hover:text-accent'}`}>{l.toUpperCase()}</button>
            ))}
          </div>
          <button type="button" role="switch" aria-checked={dark} aria-label="Changer de thème" onClick={toggle}
            className="relative h-8 w-14 shrink-0 rounded-full bg-slate-200 transition-colors dark:bg-slate-700">
            <span className="absolute left-1 top-1 flex size-6 items-center justify-center rounded-full bg-white text-amber-500 shadow transition-transform duration-300 dark:translate-x-6 dark:bg-slate-900 dark:text-blue-300">
              <svg className="size-4 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
              <svg className="hidden size-4 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
            </span>
          </button>
          {P.cv ? <a href={P.cv} download className={cvCls}>CV</a> : <span className={`${cvCls} opacity-60`}>CV</span>}
=======
        <div className="flex items-center gap-3">
          <button onClick={toggle} aria-label="Changer de thème" className="rounded-lg px-2 py-1 text-lg">{dark ? '☀️' : '🌙'}</button>
          {P.cv ? <a href={P.cv} download className={cvCls}>CV</a> : <span className={`${cvCls} opacity-60`} title="CV bientôt disponible">CV</span>}
>>>>>>> origin/main
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:hidden dark:border-slate-700">☰</button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-slate-200 px-5 py-3 md:hidden dark:border-slate-700/70">
          {links.map(([l, id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm hover:bg-slate-100 dark:hover:bg-slate-900">{l}</a></li>)}
        </ul>
      )}
    </header>
  )
}
