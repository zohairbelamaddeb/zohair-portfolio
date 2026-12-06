<<<<<<< HEAD
# Portfolio — Zohair Belamaddeb (React + Vite + Tailwind CSS)

## Lancer en local (Node.js 18+ requis)
```bash
npm install
npm run dev        # puis ouvre http://localhost:5173
npm run build      # version de production (dossier dist)
```

## Personnaliser
- **Tout le contenu** : `src/data/site.js` (liens, compétences, projets, parcours, qualités, dossiers de compétences).
- **Ta photo** : remplace `public/photo.jpg` par ta photo (même nom, format carré/portrait de préférence).
  Avec un PNG détouré (fond transparent), mets `photoMode: 'cutout'` dans `site.js`.
- **CV** : remplace `public/CV_ZOHAIR_BELAMADDEB.pdf` (même nom).
- **Captures de projets** : mets l’image dans `public/` et renseigne `img:'/mon-projet.png'` dans le projet (`site.js`).
- **Liens des projets** : renseigne `demo` et `gh` dans chaque projet.
- **Traductions (FR/EN)** : `src/data/en.js` (texte français exact → anglais). Si tu changes un texte français, mets à jour sa clé.
- **Couleur principale** : variable `--ac` dans `src/index.css`.
- **Envoi du formulaire** : via FormSubmit vers l’e-mail de `site.js`. Au 1er message, un mail d’activation arrive sur cette adresse : clique sur le lien.

## Déployer sur Vercel
Pousse le projet sur GitHub, puis vercel.com → Add New Project → importe le dépôt → Deploy (Vite détecté automatiquement).
=======
# Zohair | Personal Portfolio

A modern and responsive personal portfolio built to showcase my profile, technical skills, academic journey, and projects.

## About Me

Hi, I'm Zohair, a Computer Science student currently pursuing a Bachelor's degree at EST Kénitra, Morocco.

I hold a Specialized Technician Diploma (DTS) and I'm passionate about software development, modern web technologies, and continuous learning.

## Technologies

- React.js
- Vite
- Tailwind CSS
- JavaScript
- HTML5
- CSS3

## Features

- Modern and responsive design
- Light and Dark mode
- Smooth animations and transitions
- Skills and technologies showcase
- Projects presentation
- Education timeline
- Contact section

## Getting Started

Clone the repository:

```bash
git clone https://github.com/USERNAME/zohair-portfolio.git
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Deployment

Deployed using Vercel.

## Contact

- GitHub: https://github.com/USERNAME

---

Developed by Zohair.
>>>>>>> origin/main
