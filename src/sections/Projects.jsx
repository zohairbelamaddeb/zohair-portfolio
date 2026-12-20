import { useState } from 'react'
import { PROJECTS } from '../data/projects'
import Section from '../components/ui/Section'
import ProjectCard from '../components/projects/ProjectCard'
import ProjectModal from '../components/projects/ProjectModal'

export default function Projects() {
  const [selected, setSelected] = useState(null) // projet affiché dans la fenêtre « Voir les détails »

  return (
    <Section
      id="projets"
      eyebrow="Projets"
      title="Projets"
      subtitle="Mes projets, de la conception au développement. Les liens « Voir en réel » et GitHub seront ajoutés dès leur publication."
      wide
    >
      <div className="grid gap-8">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} onOpenDetails={() => setSelected(project)} />
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </Section>
  )
}
