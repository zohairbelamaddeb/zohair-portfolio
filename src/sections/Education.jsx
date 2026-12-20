import { EDUCATION } from '../data/education'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { cardClass } from '../components/ui/styles'

// Logo de l'établissement : vraie image si `logo.src` est renseigné, sinon le sigle
function Logo({ logo }) {
  if (logo.src) return <img src={logo.src} alt="" className="size-12 shrink-0 rounded-xl object-contain" />
  return (
    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-xs font-extrabold text-accent">
      {logo.label}
    </div>
  )
}

export default function Education() {
  return (
    <Section id="parcours" eyebrow="Parcours" title="Formation & expérience">
      <ol className="relative ml-3 border-l border-accent/30">
        {EDUCATION.map((item, index) => (
          <li key={item.title} className="relative mb-8 ml-8">
            <span className="absolute -left-[39px] top-7 size-3.5 rounded-full border-2 border-accent bg-page" />
            <Reveal delay={index * 0.08} className={`${cardClass} flex gap-4 p-6`}>
              <Logo logo={item.logo} />
              <div>
                <p className="text-xs font-semibold text-accent">
                  {item.date}
                  {item.inProgress && (
                    <span className="ml-2 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                      En cours
                    </span>
                  )}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                {item.place && <p className="text-sm text-slate-500">{item.place}</p>}
                <p className="mt-2 text-sm text-muted">{item.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
