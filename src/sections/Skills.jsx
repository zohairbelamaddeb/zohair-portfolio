<<<<<<< HEAD
import { useLang } from '../LangContext'
import { Reveal } from '../components/ui'
import Folders from '../components/Folders'
import Sphere from '../components/Sphere'

export default function Skills() {
  const lang = useLang()
  return (
    <section id="competences" className="mx-auto max-w-6xl px-5 py-24 text-center sm:px-8">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest">Tech stack</p>
        <h2 className="mt-2 text-3xl font-bold sm:text-5xl">
          {lang === 'en' ? <>Technical <span className="text-accent">skills</span></> : <>Compétences <span className="text-accent">techniques</span></>}
        </h2>
        <div className="mx-auto mt-3 h-1 w-20 rounded bg-accent/60" />
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-500">Clique sur un dossier pour voir les technologies utilisées.</p>
      </Reveal>
      <Folders />
      <Reveal className="mt-28">
        <h3 className="text-2xl font-bold sm:text-3xl">Ma stack en <span className="text-accent">3D</span></h3>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-500">Glisse la sphère dans toutes les directions et survole une icône pour zoomer dessus.</p>
      </Reveal>
      <Reveal className="mx-auto mt-6 w-full max-w-[540px] py-4"><Sphere /></Reveal>
      <Reveal as="p" className="mx-auto mt-6 max-w-md text-xs text-slate-500">Langues : arabe (maternelle), français et anglais (intermédiaire).</Reveal>
    </section>
=======
import { S } from '../data/site'
import { Section, Reveal, card, Pill } from '../components/ui'
import Sphere from '../components/Sphere'

export default function Skills() {
  return (
    <Section id="competences" center eyebrow="Tech stack" title={<>Mes <span className="text-accent">compétences</span></>}
      sub="Glisse la sphère dans toutes les directions et survole une icône pour zoomer dessus. Toutes mes compétences sont aussi listées en clair ci-dessous.">
      <Reveal className="mx-auto w-full max-w-[540px] py-4"><Sphere /></Reveal>
      <div className="mx-auto mt-12 grid max-w-5xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
        {S.map(([title, items], i) => (
          <Reveal key={title} delay={(i % 3) * 0.08} className={`${card} !p-5`}>
            <h3 className="text-sm font-semibold text-accent">{title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">{items.map((x) => <Pill key={x}>{x}</Pill>)}</div>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-md text-xs text-slate-500">Langues : arabe (maternelle), français et anglais (intermédiaire).</p>
    </Section>
>>>>>>> origin/main
  )
}
