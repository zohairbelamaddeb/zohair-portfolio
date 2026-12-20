import { useLang } from '../context/LangContext'
import { useTyping } from '../hooks/useTyping'
import { primaryButtonClass, outlineButtonClass } from '../components/ui/styles'
import SocialLinks from '../components/ui/SocialLinks'

// Les métiers qui s'écrivent en boucle (un tableau par langue)
const ROLES = {
  fr: ['Développeur Full Stack', 'Développeur React.js', 'Développeur Laravel & Spring Boot'],
  en: ['Full Stack Developer', 'React.js Developer', 'Laravel & Spring Boot Developer'],
}

// Petits helpers pour colorer le faux code de la carte
const Key = ({ children }) => <span className="text-purple-500">{children}</span>
const Str = ({ children }) => <span className="text-green-600">{`'${children}'`}</span>

function CodeCard() {
  return (
    <div className="relative scale-[1.04]">
      <div className="absolute inset-0 rotate-3 rounded-2xl bg-accent/15" />
      <div className="relative rounded-2xl border border-edge bg-card p-6 shadow-xl">
        <div className="flex items-center gap-2">
          <i className="size-3 rounded-full bg-red-500" />
          <i className="size-3 rounded-full bg-yellow-500" />
          <i className="size-3 rounded-full bg-green-500" />
          <span className="ml-auto text-xs text-slate-400">developpeur.js</span>
        </div>
        <pre className="mt-5 overflow-x-auto font-mono text-[13px] leading-6 text-muted">
          <code>
            <span className="text-slate-400">{'// Étudiant développeur'}</span>{'\n'}
            <span className="text-pink-500">const</span> <span className="text-blue-500">developpeur</span> = <span className="text-orange-500">{'{'}</span>{'\n  '}
            <Key>nom</Key>: <Str>Zohair Belamaddeb</Str>,{'\n  '}
            <Key>ecole</Key>: <Str>EST Kénitra</Str>,{'\n  '}
            <Key>front</Key>: [<Str>HTML5</Str>, <Str>CSS3</Str>, <Str>JS</Str>, <Str>React</Str>],{'\n  '}
            <Key>back</Key>: [<Str>Laravel</Str>, <Str>Spring Boot</Str>],{'\n  '}
            <Key>bdd</Key>: [<Str>MySQL</Str>, <Str>Oracle</Str>],{'\n'}
            <span className="text-orange-500">{'}'}</span>;
          </code>
        </pre>
      </div>
    </div>
  )
}

export default function Hero() {
  const lang = useLang()
  const role = useTyping(ROLES[lang])

  return (
    <section id="accueil" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="mx-auto grid max-w-7xl -translate-y-4 items-center gap-14 px-5 py-14 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="hero-item text-lg text-accent" style={{ '--delay': '.05s' }}>Salut ! Je suis</p>
          <h1 className="hero-item mt-3 text-5xl font-extrabold tracking-tight sm:text-[3.7rem]" style={{ '--delay': '.15s' }}>
            Zohair <span className="shine">Belamaddeb</span>
          </h1>
          <p className="hero-item mt-4 h-9 text-2xl font-bold sm:text-[1.75rem]" style={{ '--delay': '.3s' }} aria-label="Développeur Full Stack">
            <span>{role}</span><span className="caret text-accent">|</span>
          </p>
          <h2 className="hero-item mt-2 text-base text-slate-500 sm:text-[1.3rem]" style={{ '--delay': '.45s' }}>
            Étudiant en Génie Informatique & Gouvernance Digitale
          </h2>
          <p className="hero-item mt-4 max-w-md text-[1.0625rem] text-muted" style={{ '--delay': '.6s' }}>
            Je développe des applications web avec React.js, Laravel et Java Spring Boot.
          </p>

          <div className="hero-item mt-8 flex flex-wrap items-center gap-3" style={{ '--delay': '.75s' }}>
            <a href="#contact" className={`${primaryButtonClass} pulse-glow !py-3`}>Me contacter</a>
            <a href="#projets" className={outlineButtonClass}>Voir les projets</a>
            {/* Sur grand écran, ces icônes sont dans la colonne latérale (SocialRail) */}
            <div className="ml-2 flex gap-4 xl:hidden"><SocialLinks variant="inline" /></div>
          </div>
        </div>

        <div className="hero-item" style={{ '--delay': '.5s' }}>
          <div className="float"><CodeCard /></div>
        </div>
      </div>

      <a href="#apropos" className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-500">
        Défiler pour explorer
        <span className="h-8 w-px animate-bounce bg-accent" />
      </a>
    </section>
  )
}
