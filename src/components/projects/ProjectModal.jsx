import { useEffect } from 'react'
import TechPill from '../ui/TechPill'
import ProjectVisual from './ProjectVisual'
import { STATUS } from './status'

function LinkButton({ href, label }) {
  if (!href) {
    return (
      <button type="button" disabled title="Disponible une fois le projet publié" className="cursor-not-allowed rounded-lg border border-dashed border-slate-300 px-4 py-2 text-xs text-slate-400 dark:border-slate-700">
        {label}
      </button>
    )
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white">
      {label}
    </a>
  )
}

// Fenêtre « Voir les détails » : se ferme avec ✕, la touche Échap ou un clic à l'extérieur.
export default function ProjectModal({ project, onClose }) {
  const status = STATUS[project.status]

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !document.querySelector('[data-project-lightbox]')) onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-edge bg-card">
        <div className="p-6 pb-0"><ProjectVisual project={project} imageFit="contain" /></div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}>{status.label}</span>
              <h3 id="project-modal-title" className="mt-3 text-2xl font-bold">{project.name}</h3>
              <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[.15em] text-accent">{project.tagline}</p>
            </div>
            <button type="button" autoFocus aria-label="Fermer" onClick={onClose} className="rounded-lg border border-slate-300 px-3 py-1 text-sm dark:border-slate-700">
              ✕
            </button>
          </div>

          <p className="mt-4 text-sm text-muted">{project.description}</p>

          <h4 className="mt-5 text-sm font-semibold">Points clés</h4>
          <ul className="ml-5 mt-2 list-disc space-y-1 text-sm text-muted">
            {project.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h4 className="mt-5 text-sm font-semibold">Technologies utilisées</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((tech) => <TechPill key={tech} name={tech} />)}
          </div>

          <div className="mt-6 flex gap-2">
            <LinkButton href={project.links.demo} label="Voir en réel" />
            <LinkButton href={project.links.github} label="GitHub" />
          </div>
        </div>
      </div>
    </div>
  )
}
