import SocialLinks from '../ui/SocialLinks'

// Colonne verticale d'icônes (GitHub, LinkedIn, e-mail) fixée à gauche de l'écran.
// Affichée seulement sur grand écran (xl) pour ne pas recouvrir le contenu.
export default function SocialRail() {
  return (
    <nav
      aria-label="Réseaux sociaux"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-edge bg-card/70 p-2 backdrop-blur xl:flex"
    >
      <SocialLinks variant="rail" />
    </nav>
  )
}
