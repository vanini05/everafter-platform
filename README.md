# EverAfter

Palais Numérique — expérience d'ouverture cinématographique.

## Sprint 1 — clôturé (en revue)

Les ~20 premières secondes : silence, logo, accueil, portes, Grand Hall.

Aucune navigation. Aucune fonctionnalité. Uniquement l'émotion.

### Vidéo de livraison (navigateur)

| Format | Codec | Durée | Accès |
|--------|-------|-------|-------|
| MP4 | H.264 High, yuv420p, `+faststart`, sans audio | ~19 s | [`public/demo/everafter-sprint1-opening.mp4`](./public/demo/everafter-sprint1-opening.mp4) |

URL publique permanente de la vidéo :

https://cdn.jsdelivr.net/gh/vanini05/everafter-platform@gh-pages/demo/everafter-sprint1-opening.mp4

Séquence unique :

1. Écran noir  
2. Logo EVERAFTER  
3. Bienvenue, Anastasie.  
4. Nous sommes très heureux que tu fasses partie de notre histoire.  
5. Ouverture des portes  
6. Découverte du Grand Hall  
7. Fin  

### Déploiement Vercel

`vercel.json` est prêt (framework Vite, `outputDirectory: dist`).

Import GitHub → déploiement automatique à chaque commit sur `main` :

https://vercel.com/new/import?s=https://github.com/vanini05/everafter-platform

### Développement local

```bash
npm install
npm run dev
```

**Gel du développement :** Sprint 2 non ouvert. Aucune fonctionnalité supplémentaire avant validation de la revue Sprint 1.
