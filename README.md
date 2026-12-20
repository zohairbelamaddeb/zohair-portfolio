# Portfolio de Zohair Belamaddeb

Portfolio personnel de **Zohair Belamaddeb**, étudiant en Génie Informatique et Gouvernance Digitale à l’EST Kénitra et développeur web full stack. Le site présente mon parcours, mes projets et mes compétences en React, Laravel et Java Spring Boot.

Le portfolio propose une interface en français et en anglais, un thème clair/sombre, des galeries d’images pour les projets et un formulaire de contact.

## Technologies

- React 18 et Vite
- Tailwind CSS 4
- JavaScript

## Lancer le projet en local

Installez Node.js et npm, puis exécutez :

```bash
npm install
npm run dev
```

Vite affiche l’adresse locale du site, généralement `http://localhost:5173`.

Pour générer et prévisualiser la version de production :

```bash
npm run build
npm run preview
```

## Personnaliser après un fork

Le contenu est séparé des composants pour faciliter les modifications :

| Contenu à modifier | Fichier |
| --- | --- |
| Nom, coordonnées, réseaux sociaux, CV et photo | `src/data/profile.js` |
| Projets, descriptions, technologies, liens et images | `src/data/projects.js` |
| Compétences | `src/data/skillFolders.js` |
| Formations et parcours | `src/data/education.js` |
| Icônes des technologies | `src/data/techIcons.js` |
| Traductions anglaises | `src/i18n/en.js` |
| Couleurs et styles globaux | `src/index.css` |

Remplacez aussi les fichiers de `public/` par vos propres images et votre CV. Les captures de chaque projet peuvent être ajoutées à son dossier dans `public/projets/`. Indiquez ensuite leurs chemins dans `images` dans `src/data/projects.js` ; la galerie accepte plusieurs images par projet.

Pour utiliser le formulaire de contact sur votre propre fork, remplacez l’adresse e-mail dans `src/data/profile.js`. L’envoi passe par FormSubmit et nécessite une activation par e-mail lors du premier message.

## Déploiement

Le projet peut être déployé sur Vercel : importez le dépôt GitHub et gardez les réglages Vite détectés automatiquement (`npm run build`, dossier `dist`).

## Contact

- GitHub : [zohairbelamaddeb](https://github.com/zohairbelamaddeb)
- LinkedIn : [Zohair Belamaddeb](https://www.linkedin.com/in/zohair-belamaddeb-a0546a388)
