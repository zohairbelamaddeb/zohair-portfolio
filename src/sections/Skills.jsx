import { useLang } from '../context/LangContext'
import Section from '../components/ui/Section'
import Folders from '../components/skills/Folders'
// import Reveal from '../components/ui/Reveal'      ← pour la sphère 3D (voir plus bas)
// import Sphere from '../components/skills/Sphere'  ← pour la sphère 3D (voir plus bas)

export default function Skills() {
  const lang = useLang()
  const title = lang === 'en'
    ? <>Technical <span className="text-accent">skills</span></>
    : <>Compétences <span className="text-accent">techniques</span></>

  return (
    <Section
      id="competences"
      center
      eyebrow="Tech stack"
      title={title}
      subtitle="Clique sur un dossier pour voir les technologies utilisées."
    >
      <Folders />

      {/*
        ──────────────── SPHÈRE 3D (désactivée pour l'instant) ────────────────
        Pour la réactiver : décommenter les deux imports en haut du fichier,
        puis décommenter le bloc ci-dessous.

        <Reveal className="mt-28">
          <h3 className="text-2xl font-bold sm:text-3xl">Ma stack en <span className="text-accent">3D</span></h3>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-500">
            Glisse la sphère dans toutes les directions et survole une icône pour zoomer dessus.
          </p>
        </Reveal>
        <Reveal className="mx-auto mt-6 w-full max-w-[540px] py-4"><Sphere /></Reveal>
      */}
    </Section>
  )
}
