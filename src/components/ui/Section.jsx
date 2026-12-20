import Reveal from './Reveal'

// Section de page : petit titre (eyebrow), grand titre, sous-titre optionnel, puis le contenu.
export default function Section({ id, eyebrow, title, subtitle, center = false, wide = false, children }) {
  return (
    <section id={id} className={`mx-auto ${wide ? 'max-w-7xl' : 'max-w-6xl'} px-5 py-24 sm:px-8 ${center ? 'text-center' : ''}`}>
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
        <div className={`mt-3 h-1 w-20 rounded bg-accent/60 ${center ? 'mx-auto' : ''}`} />
        {subtitle && (
          <p className={`mt-4 max-w-2xl text-muted ${center ? 'mx-auto' : ''}`}>{subtitle}</p>
        )}
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  )
}
