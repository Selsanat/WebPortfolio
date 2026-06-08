# Portfolio Arcade — Leandro Benites

Portfolio personnel de **Leandro Benites**, programmeur gameplay, sur le thème d'une
**borne d'arcade rétro**. L'idée : se démarquer d'un portfolio classique tout en restant
**lisible et accessible pour un recruteur** (y compris pressé et sur mobile).

## L'expérience

1. **Salle 3D noire** avec une borne d'arcade au centre, éclairée par un spotlight.
2. **Au clic** sur la borne : elle s'allume, la **caméra zoome** vers l'écran.
3. **Transition glitch** vers le **portfolio plein écran**, habillé d'un effet
   **« télé cathodique » (CRT)** : scanlines, courbure, flicker, vignette.

Le contenu prime sur l'effet : un bouton **« skip intro »** mène directement au portfolio,
le texte reste du vrai HTML (lisible et indexable), et le mobile sert le portfolio sans la 3D.

## Stack technique

- **Vite + React 19** (JavaScript)
- **Three.js** via **React Three Fiber** + **@react-three/drei** pour la scène 3D
- **@react-three/postprocessing** (Bloom, Vignette)
- **gsap** pour l'animation de caméra (zoom)
- **CSS** pur pour l'effet CRT du portfolio 2D
- **i18n maison** (Context React, sans librairie) : bilingue **EN / FR**

## Démarrage

```bash
npm install
npm run dev      # serveur de dev (HMR)
npm run build    # build de production -> dist/
npm run preview  # prévisualise le build
npm run lint     # ESLint
```

## Architecture

L'app fonctionne en **deux modes** distincts (le portfolio HTML n'est *pas* rendu dans la
surface 3D, pour rester accessible et indexable) :

- **Mode 3D** : la salle, la borne, le spotlight, le zoom au clic.
- **Mode portfolio** : composant HTML/React 2D plein écran, avec l'habillage CRT par-dessus.

La bascule est pilotée par une machine à états (`src/hooks/useAppState.js`) :
`loading → intro → power-on → zooming → portfolio`.

```
src/
├─ App.jsx                  # orchestration des modes + transitions
├─ main.jsx                 # entrée React + <I18nProvider>
├─ i18n.jsx                 # Context bilingue EN/FR
├─ data/content.js          # tout le contenu (textes EN/FR + assets)
├─ hooks/                   # useAppState, useArcadeScreen, useScrollAnimations
├─ components/
│  ├─ three/                # Scene, Room, RoomLights, ArcadeCabinet, CameraRig
│  ├─ crt/                  # CRTOverlay (effet cathodique CSS)
│  ├─ portfolio/            # Hero, Experience, ProjectsGrid, FeaturedProject,
│  │                        #   ProjectCard/Modal, About, Education, Contact, Navigation...
│  └─ ui/                   # SkipButton, LoadingScreen, ClickPrompt, GlitchTransition
└─ styles/                  # variables, reset, typography, animations
public/
├─ models/arcade-cabinet.glb
├─ media/                   # captures & trailers des projets
├─ CV/                      # CV PDF (EN / FR)
├─ Textures/  fonts/  icons.svg  favicon.svg
```

## Internationalisation

Le contenu vit dans `src/data/content.js`. Seuls les **textes** sont dupliqués EN/FR ;
les assets neutres (URLs, chemins d'images/vidéos, embeds) sont définis une seule fois et
fusionnés par langue. Les composants consomment le contenu via le hook `useI18n()` pour
réagir au changement de langue. Le site démarre en **anglais** ; le choix est mémorisé en
localStorage.

## État

Phases 1 à 5 implémentées (portfolio, CRT, scène 3D, transition, finitions). Reste le
**déploiement Vercel** et le polish (optimisation du `.glb`, poids des médias).
Voir [CLAUDE.md](CLAUDE.md) pour le détail du brief et de l'avancement.

## Déploiement

Déploiement prévu sur **Vercel** (build statique Vite, dossier `dist/`).
