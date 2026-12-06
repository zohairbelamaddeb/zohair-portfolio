import { useEffect, useState } from 'react'
import { LangContext } from './LangContext'
import { setLanguage, startI18n } from './i18n'
import DotsBackground from './components/DotsBackground'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import { Mindset, Achievements } from './sections/Extras'
import Contact from './sections/Contact'

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('lang') || 'fr' } catch { return 'fr' } })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* ignore */ }
  }, [dark])

  useEffect(() => startI18n(), [])
  useEffect(() => {
    setLanguage(lang)
    try { localStorage.setItem('lang', lang) } catch { /* ignore */ }
  }, [lang])

  return (
    <LangContext.Provider value={lang}>
      <DotsBackground />
      <Navbar dark={dark} toggle={() => setDark(!dark)} lang={lang} setLang={setLang} />
      <main>
        <Hero /><About /><Skills /><Projects /><Education /><Mindset /><Achievements /><Contact />
      </main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-700/70">
        © {new Date().getFullYear()} Zohair — Conçu avec soin
      </footer>
    </LangContext.Provider>
  )
}
