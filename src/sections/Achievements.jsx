import { ACHIEVEMENTS } from '../data/achievements'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { cardClass } from '../components/ui/styles'

// Certifications, hackathons, distinctions… (section désactivée pour l'instant : voir App.jsx)
export default function Achievements() {
  return (
    <Section id="realisations" eyebrow="Réalisations" title="Certifications & étapes">
      {ACHIEVEMENTS.length === 0 ? (
        <Reveal className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700">
          Rien à afficher pour l’instant, et c’est normal. Certifications, hackathons et résultats académiques apparaîtront ici au fil du temps.
        </Reveal>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <Reveal key={item.title} className={`${cardClass} p-6`}>
              <p className="text-xs text-accent">{item.date}</p>
              <h3 className="mt-1 font-semibold">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.issuer}</p>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
