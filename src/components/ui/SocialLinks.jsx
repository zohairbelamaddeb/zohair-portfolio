import { SOCIAL_LINKS } from '../../data/social'
import Icon from './Icon'

// Les trois façons d'afficher les réseaux sociaux :
//  - inline : petites icônes à côté des boutons (page d'accueil, petits écrans)
//  - rail   : colonne verticale fixée à gauche de l'écran
//  - circle : ronds colorés (section Contact)
const VARIANTS = {
  inline: { link: 'text-slate-500 transition hover:text-accent', size: 22 },
  rail: {
    link: 'flex size-10 items-center justify-center rounded-full text-muted transition hover:bg-accent hover:text-white',
    size: 22,
  },
  circle: {
    link: 'flex size-11 items-center justify-center rounded-full bg-slate-200/70 text-slate-600 transition hover:-translate-y-0.5 hover:bg-accent hover:text-white dark:bg-slate-800 dark:text-slate-300',
    size: 22,
  },
}

export default function SocialLinks({ variant = 'inline' }) {
  const { link, size } = VARIANTS[variant]
  // Dans la colonne latérale, on masque les liens non renseignés ; ailleurs on les affiche grisés.
  const links = variant === 'rail' ? SOCIAL_LINKS.filter((item) => item.href) : SOCIAL_LINKS

  return links.map(({ name, icon, href }) =>
    href ? (
      <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className={link}>
        <Icon name={icon} size={size} />
      </a>
    ) : (
      <span key={name} title={`${name} : à ajouter`} className={`${link} opacity-40`}>
        <Icon name={icon} size={size} />
      </span>
    ),
  )
}
