# Portfolio de Jérémy Roy-Côté

Site statique en HTML, CSS et JavaScript. Les projets et leurs médias sont définis dans `data/projects.json`.

## Aperçu local

Depuis la racine du dépôt, lance un serveur HTTP local :

```powershell
python -m http.server 8000
```

Ouvre ensuite <http://localhost:8000>. Le serveur est nécessaire pour charger le JSON des projets et tester les chemins de la page 404.

## Fichiers principaux

- `index.html` : page d’accueil et carousel.
- `Projets/Projets.html` : galerie, filtres et fiches détaillées.
- `data/projects.json` : contenu, ordre, tags et médias des projets.
- `js/portfolio.js` : affichage dynamique des projets.
- `js/404Randomizer.js` : contenu aléatoire de la page 404.
- `styles.css` : styles du site.
