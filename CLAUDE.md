# Portfolio Arcade — Brief projet

## Vue d'ensemble

Portfolio personnel de Leandro Benites (programmeur gameplay / jeux vidéo) sur le thème
**borne d'arcade rétro**. Le but est de se démarquer d'un portfolio classique tout en
restant **lisible et accessible pour un recruteur**, y compris pressé et sur mobile.

L'expérience visée :
1. Une **salle noire** avec une **borne d'arcade au centre**, éclairée par un seul
   **spotlight** venu du plafond.
2. Au **clic** sur la borne : elle s'allume, la **caméra zoome vers l'écran**.
3. Transition (fondu) vers le **portfolio**, affiché en plein écran avec un **effet
   "télé cathodique" (CRT)** : scanlines, légère courbure des bords, grésillement,
   vignette.

## Stack technique

- **Vite + React** (JavaScript) comme base de l'app.
- **Three.js** via **React Three Fiber (R3F)** pour la scène 3D (déclaratif, façon JSX).
- **@react-three/drei** : helpers (`useGLTF`, `SpotLight`, caméras, `Environment`...).
- **@react-three/postprocessing** : effets de post-traitement (bloom, scanlines,
  aberration chromatique, bruit) — option pour un CRT "shader".
- **gsap** : animations de caméra (le zoom vers l'écran).
- L'effet CRT du portfolio 2D est fait en **CSS** (scanlines, courbure, flicker, vignette).
- **i18n maison** (sans librairie) : Context React bilingue **EN/FR** (`src/i18n.jsx`),
  contenu centralisé dans `src/data/content.js`. EN par défaut, choix persisté en localStorage.
- **Git** pour le versionning, déploiement final prévu sur **Vercel**.

> Note : je débute en JavaScript/web mais j'ai un solide background en programmation
> (C#, C++, Lua, Unreal, Unity). Les concepts 3D (caméra, lumières, meshes, matériaux)
> me sont familiers. N'hésite pas à m'expliquer le code JS/React quand c'est utile.

## Architecture en deux phases

Important : on **ne rend PAS** le portfolio HTML directement dans la surface 3D de
l'écran. On sépare en deux "modes" pour garder le contenu accessible :

- **Mode 3D** : la salle, la borne, le spotlight, le zoom au clic.
- **Mode portfolio** : un vrai composant HTML/React 2D plein écran (scrollable,
  indexable), avec l'habillage CRT par-dessus en CSS.

La transition entre les deux se fait par un fondu une fois le zoom caméra terminé.

## État d'avancement

**Le cœur du projet est construit** : les phases 1 à 5 sont implémentées. Reste
essentiellement le déploiement et le polish. *(Aucun commit Git pour l'instant : tout
le code est encore en working tree — un premier commit est à faire.)*

- [x] **Phase 1 — Contenu** : portfolio 2D complet en composants React (`src/components/
      portfolio/`) : Hero, Experience, Projects (grille + projet phare + modals + galerie
      média), About, Education, Contact, Navigation. **Bonus : entièrement bilingue EN/FR**
      via un i18n maison (`src/i18n.jsx` + `src/data/content.js`).
- [x] **Phase 2 — Effet CRT (CSS)** : `CRTOverlay` (`src/components/crt/`) avec **toggle
      on/off** persistant (localStorage) et désactivation auto si `prefers-reduced-motion`.
- [x] **Phase 3 — Salle 3D** : `Scene`, `Room`, `RoomLights`, `ArcadeCabinet`, `CameraRig`
      (`src/components/three/`). Modèle `public/models/arcade-cabinet.glb`. Post-processing
      Bloom + Vignette.
- [x] **Phase 4 — Transition** : machine à états (`src/hooks/useAppState.js` :
      loading → intro → power-on → zooming → portfolio). Clic borne → allumage → zoom
      caméra (gsap) → `GlitchTransition` → mode portfolio.
- [x] **Phase 5 — Finitions** : `SkipButton`, `LoadingScreen`, `ClickPrompt`, fallback
      mobile (portfolio direct, sans 3D), lazy-load de la `Scene` (`React.lazy`),
      respect de `prefers-reduced-motion`.
- [ ] **Phase 6 — Déploiement** sur Vercel *(à faire)*.

*(Joysticks animés volontairement reportés à plus tard — hors scope pour la v1.)*

### Pistes restantes / polish
- Premier commit Git + push.
- Vérifier l'optimisation du `.glb` (Draco/meshopt) et le poids des médias (vidéos `.mp4`).
- Déploiement Vercel + vérif du chargement mobile.

## Contraintes importantes (à ne jamais perdre de vue)

- **Le contenu prime sur l'effet.** Un recruteur doit pouvoir atteindre mes expériences
  même si la 3D rame ou n'est pas son truc → prévoir un **bouton "skip"** vers le mode
  portfolio.
- **Performance** : le modèle 3D doit être optimisé (Draco/meshopt via `gltfjsx`,
  textures raisonnables). Pas de scène qui plombe le mobile.
- **Responsive** : ça doit tenir la route sur téléphone, pas seulement sur desktop.
- **Accessibilité / SEO** : le texte du portfolio reste du vrai HTML, lisible et indexable.
- L'effet CRT doit rester **lisible** : du style, mais pas au point qu'on ne lise plus rien.

## Conventions

- Composants React fonctionnels (hooks), un composant par fichier.
- Logique 3D isolée dans des composants dédiés (ex. `Scene`, `ArcadeCabinet`, `RoomLights`).
- Noms de variables/fichiers en anglais, commentaires bienvenus.
- Modèles 3D dans `public/models/`, convertis si possible en composant via `gltfjsx`.

## Comment travailler avec moi

- **Une tâche claire à la fois.** Je teste après chaque étape avant de continuer.
- **Explique le code** quand il introduit un concept JS/React/R3F nouveau pour moi.
- Propose un `git commit` après chaque étape qui fonctionne.
- Si une approche a un piège (perf, compat mobile), préviens-moi avant de foncer.