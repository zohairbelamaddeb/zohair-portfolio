// Projets affichés dans la section « Projets ».
//  - status : 'done' (Réalisé) ou 'wip' (En cours)
//  - mockup : true = les images sont des maquettes illustratives (affiche « Aperçu illustratif ») ;
//             mets `false` (ou supprime la ligne) quand tu remplaces par de vraies captures d'écran.
//  - images : liste ordonnée de captures (mets les fichiers dans le dossier public du projet).
//             1 image = image simple ; plusieurs = image principale + miniatures cliquables.
//             Liste vide = illustration générée (voir projectArt.js).
//  - links  : renseigne `demo` (Voir en réel) et `github` quand les liens existent ; sinon les boutons restent désactivés.

export const PROJECTS = [
  {
    id: 'onboard',
    name: 'Plateforme d’intégration des nouveaux employés',
    tagline: 'Projet de stage — Atlantasanad Assurance',
    status: 'done',
    category: 'Développement web full-stack · Stage',
    art: 'onboard',
    images: ['/projets/onboarding-1.jpg', '/projets/onboarding-2.jpg'],
    mockup: true,
    description: 'Plateforme de digitalisation du parcours d’intégration (onboarding) des nouveaux collaborateurs, développée au sein d’une équipe en environnement professionnel.',
    highlights: [
      'Parcours d’intégration digitalisé pour les nouveaux employés',
      'Travail en équipe dans un cycle de développement logiciel en entreprise',
    ],
    stack: [
      'React.js',
      'Laravel',
      'Inertia.js',
      'MySQL',
    ],
    links: { demo: '', github: 'https://github.com/zohairbelamaddeb/onboarding_app' },
  },
  {
    id: 'event',
    name: 'EventPass AI',
    tagline: 'SaaS Event Management & QR Access Control Platform',
    status: 'done',
    category: 'SaaS · Développement web full-stack',
    imageSide: 'right',
    art: 'event',
    images: [
      '/projets/eventpass/01.png',
      '/projets/eventpass/02.png',
      '/projets/eventpass/03.png',
      '/projets/eventpass/04.png',
      '/projets/eventpass/05.png',
    ],
    mockup: false,
    description: 'Conception et développement d’une plateforme SaaS de gestion d’événements, d’inscriptions et de participants avec Laravel 13, React.js et MariaDB.',
    highlights: [
      'Système de billetterie avec QR Codes',
      'Contrôle d’accès (check-in)',
      'Gestion multi-organisations',
      'Statistiques en temps réel',
    ],
    stack: [
      'Laravel',
      'React.js',
      'MariaDB',
      'API REST',
    ],
    links: { demo: '', github: 'https://github.com/zohairbelamaddeb/eventpass-ai' },
  },
  {
    id: 'helpdesk',
    name: 'HelpDesk',
    tagline: 'SaaS Helpdesk Platform',
    status: 'wip',
    category: 'SaaS · Développement web full-stack',
    art: 'helpdesk',
    images: [
      '/projets/helpdesk/01.png',
      '/projets/helpdesk/02.png',
      '/projets/helpdesk/03.png',
      '/projets/helpdesk/04.png',
    ],
    mockup: false,
    description: 'Plateforme SaaS de helpdesk pour gérer les tickets de support client, fluidifier la communication et améliorer l’efficacité des équipes de support.',
    highlights: [
      'Gestion des tickets de support client',
      'Communication fluidifiée avec les clients',
      'Suivi de l’efficacité de l’équipe de support',
    ],
    stack: [
      'Laravel',
      'React.js',
      'MySQL',
      'API REST',
    ],
    links: { demo: '', github: 'https://github.com/zohairbelamaddeb/helpdesk' },
  },
]
