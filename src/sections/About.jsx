import { P } from '../data/site'
<<<<<<< HEAD
import { useLang } from '../LangContext'
import { Reveal } from '../components/ui'

const b = 'text-slate-900 dark:text-white'
const chip = 'float absolute flex size-14 items-center justify-center rounded-xl border border-accent/30 bg-white/80 text-accent shadow-lg backdrop-blur dark:bg-slate-900/70'
const CODE = '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'
const SRV = '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>'
const DB = '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>'
const LAYERS = '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'
const Svg = ({ d, cls = 'size-6' }) => (
  <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
const feats = [
  [CODE, 'Développement Full-Stack', 'React, Laravel et Java Spring Boot : des applications web modernes.'],
  [DB, 'Bases de données & API', 'MySQL, MariaDB, Oracle et PL/SQL.'],
  [LAYERS, 'Qualité & DevOps', 'Tests, Docker, CI/CD et bonnes pratiques.'],
]

export default function About() {
  const lang = useLang()
  const cutout = P.photoMode === 'cutout'
  const outline = 'inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent dark:border-slate-600'
  return (
    <section id="apropos" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            {lang === 'en' ? <>About <span className="text-accent">me.</span></> : <>À propos <span className="text-accent">de moi.</span></>}
          </h2>
          <div className="mt-4 h-px w-56 bg-gradient-to-r from-accent/70 to-transparent" />
          <h3 className="mt-6 text-lg font-bold">Étudiant en Génie Informatique & Développeur Full-Stack</h3>
          <div className="mt-4 space-y-4 text-slate-600 dark:text-slate-300">
            {lang === 'en'
              ? <p>Student in the <b className={b}>Bachelor in Computer Engineering and Digital Governance</b> program at EST Kénitra, holder of a <b className={b}>DTS in Digital Development, Full Stack track</b>.</p>
              : <p>Étudiant en <b className={b}>Bachelor Génie Informatique et Gouvernance Digitale</b> à l’EST Kénitra, titulaire d’un <b className={b}>DTS en Développement Digital, option Full Stack</b>.</p>}
            <p>Mon cursus couvre la modélisation orientée objet, la conception avancée de bases de données, le test et la qualité logicielle, la cybersécurité et le DevOps. Je développe des applications web avec React.js et Laravel, et je maîtrise Java Spring Boot, Oracle et PL/SQL.</p>
            <p>J’aime concevoir des applications complètes, du frontend au backend, avec rigueur et autonomie.</p>
          </div>
          <div className="mt-6 flex gap-4 rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/15 to-transparent p-5">
            <svg className="mt-0.5 size-5 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.15em] text-accent">Mon objectif</p>
              <p className="mt-1 text-sm">Concevoir des applications web complètes, fiables et évolutives, du frontend au backend.</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projets" className="glow inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
              <Svg d={CODE} cls="size-4" />Voir mes projets<Svg d='<path d="M5 12h14M13 6l6 6-6 6"/>' cls="size-4" />
            </a>
            {P.cv && <a href={P.cv} download className={outline}><Svg d='<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>' cls="size-4" />Télécharger mon CV</a>}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto aspect-square w-full max-w-[430px]">
          <div className="absolute inset-x-[-4%] bottom-[10%] h-[24%] rotate-[-7deg] rounded-[50%] border-[3px] border-accent" style={{ boxShadow: '0 0 26px rgb(var(--ac)/.7),inset 0 0 18px rgb(var(--ac)/.35)' }} />
          <div className="absolute inset-[7%] rounded-full" style={{ boxShadow: '0 0 0 3px rgb(var(--ac)),0 0 44px 6px rgb(var(--ac)/.5),inset 0 0 30px rgb(var(--ac)/.25)' }} />
          {cutout ? (
            <img src={P.photo} alt="Zohair Belamaddeb" className="absolute inset-x-[8%] -top-[6%] bottom-[10%] size-auto h-[96%] w-[84%] object-contain object-bottom" />
          ) : (
            <div className="absolute inset-[10%] overflow-hidden rounded-full bg-accent/10">
              <div className="flex size-full items-center justify-center text-7xl font-extrabold text-accent/40">Z</div>
              {P.photo && <img src={P.photo} alt="Zohair Belamaddeb" className="absolute inset-0 size-full object-cover object-top" />}
            </div>
          )}
          <div className={`${chip} left-[3%] top-[13%]`}><Svg d={CODE} /></div>
          <div className={`${chip} right-[1%] top-[24%]`} style={{ animationDelay: '-2s' }}><Svg d={SRV} /></div>
          <div className={`${chip} bottom-[26%] left-[1%]`} style={{ animationDelay: '-4s' }}><Svg d={DB} /></div>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {feats.map(([d, t, x], i) => (
          <Reveal key={t} delay={i * 0.08} className="lift flex items-start gap-4 rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/10 to-transparent p-5 dark:border-slate-700/70">
            <span className="mt-0.5 text-accent"><Svg d={d} cls="size-[22px]" /></span>
            <div><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{x}</p></div>
          </Reveal>
        ))}
      </div>
    </section>
=======
import { Section, Reveal, card } from '../components/ui'

const facts = [['Formation', 'Bachelor — EST Kénitra'], ['Langues', 'Arabe · Français · Anglais'], ['Lieu', 'Kénitra, Maroc']]
const b = 'text-slate-900 dark:text-white'

export default function About() {
  return (
    <Section id="apropos" eyebrow="À propos" title="Un étudiant avec un esprit de bâtisseur">
      <div className="grid items-start gap-10 md:grid-cols-[260px_1fr]">
        <Reveal className="aspect-square overflow-hidden rounded-2xl border border-dashed border-accent/50 bg-accent/5">
          {P.photo
            ? <img src={P.photo} alt="Zohair Belamaddeb" loading="lazy" className="size-full object-cover" />
            : <div className="flex size-full items-center justify-center text-6xl font-extrabold text-accent/40" title="Ajoute ta photo dans data/site.js">Z</div>}
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-slate-600 dark:text-slate-300">
          <p>Étudiant en <b className={b}>Bachelor Génie Informatique et Gouvernance Digitale</b> à l’EST Kénitra, titulaire d’un <b className={b}>DTS en Développement Digital, option Full Stack</b>.</p>
          <p>Mon cursus couvre la modélisation orientée objet, la conception avancée de bases de données, le test et la qualité logicielle, la cybersécurité et le DevOps. Je développe des applications web avec React.js et Laravel, et je maîtrise Java Spring Boot, Oracle et PL/SQL.</p>
          <p>J’aime concevoir des applications complètes, du frontend au backend, avec rigueur et autonomie.</p>
          <div className="grid gap-4 pt-2 sm:grid-cols-3">
            {facts.map(([k, v]) => <div key={k} className={`${card} lift !p-4`}><p className="text-xs font-semibold text-accent">{k}</p><p className={`mt-1 font-semibold ${b}`}>{v}</p></div>)}
          </div>
        </Reveal>
      </div>
    </Section>
>>>>>>> origin/main
  )
}
