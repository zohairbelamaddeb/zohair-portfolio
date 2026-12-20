import { useEffect, useState } from 'react'
import { LangContext } from './context/LangContext'
import { setLanguage, startTranslationObserver } from './i18n/translator'
import DotsBackground from './components/effects/DotsBackground'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import SocialRail from './components/layout/SocialRail'
import About from './sections/About'
// import Achievements from './sections/Achievements'   ← certifications (désactivées pour l'instant)
import Contact from './sections/Contact'
import Education from './sections/Education'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

// Lit une valeur sauvegardée dans le navigateur (avec une valeur par défaut si indisponible)
function readStorage(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}

function readLanguage() {
  return readStorage('lang', 'fr') === 'en' ? 'en' : 'fr'
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* stockage indisponible : on ignore */
  }
}

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [lang, setLang] = useState(readLanguage)

  // Thème : la classe "dark" sur <html> active les couleurs sombres
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    writeStorage('theme', dark ? 'dark' : 'light')
  }, [dark])

  // Langue : traduit la page et mémorise le choix
  useEffect(() => startTranslationObserver(), [])
  useEffect(() => {
    setLanguage(lang)
    writeStorage('lang', lang)
  }, [lang])

  return (
    <LangContext.Provider value={lang}>
      <DotsBackground />
      <Navbar dark={dark} onToggleTheme={() => setDark(!dark)} lang={lang} onChangeLang={setLang} />
      <SocialRail />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        {/* <Achievements />  ← certifications : décommenter (et l'import ci-dessus) pour les afficher */}
        <Contact />
      </main>

      <Footer />
    </LangContext.Provider>
  )
}
