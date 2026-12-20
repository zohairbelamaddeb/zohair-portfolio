// Parcours (du plus récent au plus ancien).
//  - inProgress : affiche le badge « En cours »
//  - logo.src   : chemin d'un vrai logo (mets l'image dans /public, ex. '/logos/est.png') ; sinon le sigle `label` est affiché

export const EDUCATION = [
  {
    date: '2026 – 2027',
    inProgress: true,
    title: 'Bachelor en Génie Informatique et Gouvernance Digitale',
    place: 'EST Kénitra',
    text: 'Modélisation orientée objet, bases de données avancées, test et qualité logicielle, cybersécurité et DevOps.',
    logo: { label: 'EST', src: '' },
  },
  {
    date: '2026 · 1 mois',
    title: 'Stage professionnel — Atlantasanad Assurance',
    place: '',
    text: 'Participation au développement d’une plateforme de digitalisation de l’intégration (onboarding) des nouveaux employés. Découverte du travail en équipe et du cycle de développement logiciel en milieu professionnel.',
    logo: { label: 'AA', src: '' },
  },
  {
    date: '2024 – 2026',
    title: 'Technicien Spécialisé en Développement Digital — Option Full Stack',
    place: 'ISTA Cité de l’Air, El Jadida',
    text: 'Formation en développement digital, option Full Stack.',
    logo: { label: 'ISTA', src: '' },
  },
  {
    date: '2024',
    title: 'Baccalauréat Sciences de la Vie et de la Terre',
    place: '',
    text: 'Baccalauréat obtenu en 2024.',
    logo: { label: 'Bac', src: '' },
  },
]
