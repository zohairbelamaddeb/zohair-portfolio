import { cardClass } from '../ui/styles'
import Reveal from '../ui/Reveal'
import TechPill from '../ui/TechPill'
import LinkMenu from './LinkMenu'
import ProjectVisual from './ProjectVisual'

// Carte « large » d'un projet : visuel à gauche, informations à droite.
export default function ProjectCard({ project, onOpenDetails }) {
  const imageOrder = project.imageSide === 'right' ? 'lg:order-2' : 'lg:order-1'
  const contentOrder = project.imageSide === 'right' ? 'lg:order-1' : 'lg:order-2'

  return (
    <Reveal className={`lift grid overflow-hidden ${cardClass} lg:grid-cols-[1.1fr_1fr]`}>
      <div className={`flex flex-col justify-center border-b border-edge bg-accent/5 p-5 lg:border-b-0 lg:border-r ${imageOrder}`}>
        <ProjectVisual project={project} />
      </div>

      <div className={`flex flex-col p-7 ${contentOrder}`}>
        <p className="font-mono text-[11px] font-medium uppercase tracking-[.15em] text-accent">{project.category}</p>
        <h3 className="mt-2 text-2xl font-bold">{project.name}</h3>
        <p className="mt-1 text-xs font-semibold text-slate-500">{project.tagline}</p>
        <p className="mt-3 text-sm text-muted">{project.description}</p>

        <ul className="ml-4 mt-3 list-disc space-y-1 text-sm text-muted">
          {project.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => <TechPill key={tech} name={tech} />)}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <button
            type="button"
            onClick={onOpenDetails}
            className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition hover:bg-accent hover:text-white"
          >
            Voir les détails ↗
          </button>
          <LinkMenu links={project.links} />
        </div>
      </div>
    </Reveal>
  )
}
