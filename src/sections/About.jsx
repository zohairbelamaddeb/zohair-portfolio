import { profile } from '../data/profile'
import { useLang } from '../context/LangContext'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import { outlineButtonClass } from '../components/ui/styles'

const FEATURES = [
  { icon: 'code', title: 'Développement Full-Stack', text: 'React, Laravel et Java Spring Boot : des applications web modernes.' },
  { icon: 'database', title: 'Bases de données & API', text: 'MySQL, MariaDB, Oracle et PL/SQL.' },
  { icon: 'layers', title: 'Qualité & DevOps', text: 'Tests, Docker, CI/CD et bonnes pratiques.' },
]

const strong = 'text-strong'

// Présentation (français / anglais) : le texte contient des mots en gras, donc on ne peut pas
// le traduire phrase par phrase automatiquement.
function Intro({ lang }) {
  if (lang === 'en') {
    return (
      <p>
        Student in the <b className={strong}>Bachelor in Computer Engineering and Digital Governance</b> program at EST Kénitra,
        holder of a <b className={strong}>DTS in Digital Development, Full Stack track</b>.
      </p>
    )
  }
  return (
    <p>
      Étudiant en <b className={strong}>Bachelor Génie Informatique et Gouvernance Digitale</b> à l’EST Kénitra,
      titulaire d’un <b className={strong}>DTS en Développement Digital, option Full Stack</b>.
    </p>
  )
}

// Photo ronde avec halo lumineux, orbite et trois pastilles flottantes
function PhotoFrame() {
  const cutout = profile.photoMode === 'cutout'
  const chip = 'float absolute flex size-14 items-center justify-center rounded-xl border border-accent/30 bg-white/80 text-accent shadow-lg backdrop-blur dark:bg-slate-900/70'

  return (
    <Reveal delay={0.1} className="relative mx-auto aspect-square w-full max-w-[540px]">
      <div
        className="absolute inset-x-[-4%] bottom-[10%] h-[24%] rotate-[-7deg] rounded-[50%] border-[3px] border-accent"
        style={{ boxShadow: '0 0 26px rgb(var(--ac) / 0.7), inset 0 0 18px rgb(var(--ac) / 0.35)' }}
      />
      <div
        className="absolute inset-[7%] rounded-full"
        style={{ boxShadow: '0 0 0 3px rgb(var(--ac)), 0 0 44px 6px rgb(var(--ac) / 0.5), inset 0 0 30px rgb(var(--ac) / 0.25)' }}
      />

      {cutout ? (
        <img src={profile.photo} alt={profile.name} className="absolute inset-x-[8%] -top-[6%] bottom-[10%] h-[96%] w-[84%] object-contain object-bottom" />
      ) : (
        <div className="absolute inset-[10%] overflow-hidden rounded-full bg-accent/10">
          <div className="flex size-full items-center justify-center text-7xl font-extrabold text-accent/40">Z</div>
          {profile.photo && <img src={profile.photo} alt={profile.name} className="absolute inset-0 size-full object-cover object-top" />}
        </div>
      )}

      <div className={`${chip} left-[3%] top-[13%]`}><Icon name="code" size={24} strokeWidth={1.8} /></div>
      <div className={`${chip} right-[1%] top-[24%]`} style={{ animationDelay: '-2s' }}><Icon name="server" size={24} strokeWidth={1.8} /></div>
      <div className={`${chip} bottom-[26%] left-[1%]`} style={{ animationDelay: '-4s' }}><Icon name="database" size={24} strokeWidth={1.8} /></div>
    </Reveal>
  )
}

export default function About() {
  const lang = useLang()

  return (
    <section id="apropos" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            {lang === 'en' ? <>About <span className="text-accent">me.</span></> : <>À propos <span className="text-accent">de moi.</span></>}
          </h2>
          <div className="mt-4 h-px w-56 bg-gradient-to-r from-accent/70 to-transparent" />
          <h3 className="mt-6 text-lg font-bold">Étudiant en Génie Informatique & Développeur Full-Stack</h3>

          <div className="mt-4 space-y-4 text-muted">
            <Intro lang={lang} />
            <p>
              Mon cursus couvre la modélisation orientée objet, la conception avancée de bases de données, le test et la qualité
              logicielle, la cybersécurité et le DevOps. Je développe des applications web avec React.js et Laravel, et je maîtrise
              Java Spring Boot, Oracle et PL/SQL.
            </p>
            <p>J’aime concevoir des applications complètes, du frontend au backend, avec rigueur et autonomie.</p>
          </div>

          <div className="mt-6 flex gap-4 rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/15 to-transparent p-5">
            <Icon name="target" size={20} className="mt-0.5 shrink-0 text-accent" />
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.15em] text-accent">Mon objectif</p>
              <p className="mt-1 text-sm">Concevoir des applications web complètes, fiables et évolutives, du frontend au backend.</p>
            </div>
          </div>

          {profile.cv && (
            <a href={profile.cv} download className={`${outlineButtonClass} mt-6`}>
              <Icon name="download" size={16} />
              Télécharger mon CV
            </a>
          )}
        </Reveal>

        <PhotoFrame />
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {FEATURES.map(({ icon, title, text }, index) => (
          <Reveal
            key={title}
            delay={index * 0.08}
            className="lift flex items-start gap-4 rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/10 to-transparent p-5"
          >
            <Icon name={icon} size={22} className="mt-0.5 shrink-0 text-accent" />
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
