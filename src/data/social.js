import { profile } from './profile'

// Liens de réseaux sociaux (un lien vide est affiché désactivé, ou masqué dans la barre latérale).
export const SOCIAL_LINKS = [
  { name: 'GitHub', icon: 'github', href: profile.github },
  { name: 'LinkedIn', icon: 'linkedin', href: profile.linkedin },
  { name: 'E-mail', icon: 'mail', href: profile.email ? `mailto:${profile.email}` : '' },
]
