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
