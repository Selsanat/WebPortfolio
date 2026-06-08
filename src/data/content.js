// =============================================================================
// Contenu du portfolio — bilingue (EN par defaut, FR au choix)
// -----------------------------------------------------------------------------
// Principe : on ne duplique QUE le texte. Tout ce qui ne se traduit pas (URLs,
// chemins d'images/videos, embeds...) est defini une seule fois dans des objets
// "assets" partages, puis fusionne avec le texte de chaque langue. Ca evite que
// les liens divergent entre EN et FR quand on en modifie un.
//
// Pour consommer ces donnees : passer par le hook useI18n() (voir src/i18n.jsx),
// pas par un import direct, sinon le composant ne reagit pas au changement de
// langue.
// =============================================================================

// --- Liens & contacts (identiques quelle que soit la langue) -----------------
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/leandrobenites/',
  github: 'https://github.com/Selsanat',
  itchio: 'https://selsanat.itch.io',
  email: 'LeandroBenitesP@hotmail.com',
  phone: '+33 6 66 90 90 02',
}

// Deux versions du CV : la bonne est servie selon la langue active.
export const CV = {
  en: '/CV/CV_LeandroBenites_EN_2026.pdf',
  fr: '/CV/CV_LeandroBenites_FR_2026.pdf',
}

// --- Assets neutres du projet "featured" (Les Legendaires) -------------------
const featuredAssets = {
  metric: '2M+',
  cardImage: '/media/legendaires/illustration.png',
  imageFit: 'cover',
  media: [
    { type: 'video', src: '/media/legendaires/trailer.mp4', poster: '/media/legendaires/thumbnail.png', alt: 'Les Legendaires official trailer' },
    { type: 'video', src: '/media/legendaires/gameplay.mp4', poster: '/media/legendaires/illustration.png', alt: 'Les Legendaires gameplay' },
  ],
}

// --- Assets neutres des projets (grille), indexes par id ---------------------
const projectAssets = {
  deilist: {
    year: '2025-26',
    engine: 'Unreal Engine 5',
    language: 'C++',
    cardImage: '/media/deilist/title.png',
    imageFit: 'cover',
    media: [
      { type: 'video', src: '/media/deilist/trailer.mp4', poster: '/media/deilist/title.png', alt: 'Deilist trailer' },
      { type: 'image', src: '/media/deilist/collage.png', alt: 'Deilist gameplay collage' },
      { type: 'image', src: '/media/deilist/title.png', alt: 'Deilist title screen' },
    ],
    steam: 'https://store.steampowered.com/app/4395610/Deilist_And_Nothing_Remains/',
    link: 'https://samoilenkoanna.itch.io/deilist-and-nothing-remains',
  },
  koi: {
    year: '2024-25',
    engine: 'Unity',
    language: 'C#',
    cardImage: '/media/koi/mainMenu.png',
    imageFit: 'cover',
    media: [
      { type: 'image', src: '/media/koi/mainMenu.png', alt: 'Koi main menu' },
      { type: 'image', src: '/media/koi/fall.png', alt: 'Koi gameplay' },
      { type: 'image', src: '/media/koi/key.png', alt: 'Koi puzzle mechanic' },
      { type: 'image', src: '/media/koi/logo.png', alt: 'Koi logo' },
    ],
    link: 'https://vincentmansion.itch.io/koi',
  },
  frei: {
    year: '2023-24',
    engine: 'Unity',
    language: 'C#',
    cardImage: '/media/frei/thumbnail-poster.png',
    imageFit: 'contain',
    media: [
      { type: 'video', src: '/media/frei/trailer.mp4', poster: '/media/frei/thumbnail-poster.png', alt: 'Frei trailer' },
      { type: 'image', src: '/media/frei/mechanic.gif', alt: 'Frei core mechanic' },
      { type: 'image', src: '/media/frei/rollingorb.gif', alt: 'Frei rolling orb ability' },
    ],
    link: 'https://infornographie.itch.io/frei',
  },
  shadowbound: {
    year: '2023',
    engine: 'Unity',
    language: 'C#',
    cardImage: '/media/shadowbound/thumbnail.png',
    imageFit: 'cover',
    media: [
      { type: 'video', src: '/media/shadowbound/trailer.mp4', poster: '/media/shadowbound/thumbnail.png', alt: 'ShadowBound trailer' },
      { type: 'image', src: '/media/shadowbound/gameplay.png', alt: 'ShadowBound gameplay' },
    ],
    link: 'https://teliausimontroalen.itch.io/shadowbound',
  },
  webgl: {
    year: '2024',
    engine: 'Unity',
    language: 'C#',
    cardImage: '/media/portfolio/Wallpaper.png',
    imageFit: 'cover',
    embed: {
      src: 'https://html-classic.itch.zone/html/16059812/index.html',
      width: 980,
      height: 660,
    },
    media: [
      { type: 'image', src: '/media/portfolio/Wallpaper.png', alt: 'WebGL portfolio game key art' },
    ],
    link: 'https://selsanat.itch.io/portfolioleandrobenites',
  },
}

// Ordre d'affichage de la grille de projets.
const projectOrder = ['deilist', 'koi', 'frei', 'shadowbound', 'webgl']

// =============================================================================
// TEXTES TRADUISIBLES
// =============================================================================

const text = {
  en: {
    hero: {
      name: 'Leandro Benites',
      title: 'Gameplay Programmer',
      oneLiner: 'Gameplay programmer with 2+ years in studios, shipping live games in Lua/Luau (Roblox), C# (Unity) and C++ (Unreal).',
    },
    featured: {
      title: 'Les Legendaires',
      subtitle: 'Roblox — Licensed tie-in to the feature film',
      metricLabel: 'visits on Roblox',
      genreTags: ['3D', 'MMORPG', 'Multiplayer', 'Made for RIVRS'],
      facts: { team: '13 people', platform: 'PC & Mobile', duration: '4 months' },
      contributions: [
        'Quest system — full infrastructure + quest UI',
        'In-game dialogue system',
        'All NPCs and shop NPCs',
        'Player-guidance pathfinding tools',
        'Authoring tools for studio artists',
      ],
      tags: ['Lua/Luau', 'Roblox Studio', 'Multiplayer', 'Client/Server', 'Mobile/PC'],
      context: 'Official tie-in to the Les Legendaires feature film (French comic-book IP). Built in partnership with PAN.',
      details: {
        description: "Les Legendaires is a licensed Roblox game tied to the French comic-book franchise's feature film, built in partnership with PAN (the studio behind the film). When this project started, RIVRS merged its entire France team onto this single title — making it the studio's flagship production.",
        challenges: [
          'Designing a quest system flexible enough for designers to author new content without code changes',
          'Handling multiplayer synchronization for quests, NPCs, and dialogues across client/server',
          'Shipping on both mobile and PC with consistent performance and UX',
          "Coordinating with PAN's creative constraints on a licensed IP",
        ],
        learnings: [
          'Architecting scalable gameplay systems that non-programmers can extend',
          'Client/server networking patterns for real-time multiplayer on Roblox',
          'Working within a licensed IP pipeline — approval loops, brand guidelines, deadlines',
        ],
        role: 'Gameplay Programmer at RIVRS',
        team: 'Full France team merged onto this project',
        duration: 'Jul 2024 → Present',
      },
    },
    experience: [
      {
        company: 'RIVRS',
        role: 'Gameplay Programmer',
        type: 'Apprenticeship → Full-time',
        dates: 'Jul 2024 → Present',
        location: 'Remote (Rennes)',
        highlights: [
          'Owned the quest system, dialogue, NPCs, and pathfinding on Les Legendaires (2M+ visits)',
          'High autonomy on several live UGC Roblox experiences',
          'Currently building an unreleased roguelike on Roblox (full-time)',
        ],
      },
      {
        company: 'Focus Entertainment',
        role: 'DevOps Assistant (Internship)',
        type: 'Internship — 6 months',
        dates: 'Jan 2024 → Jun 2024',
        location: 'Paris',
        highlights: [
          'Stood up group-wide CI/CD service for Unreal Engine builds',
          'Infrastructure as Code: Terraform, Ansible (AWX), QuickBuild',
          'Microsoft Azure cloud, scripting in JavaScript/TypeScript',
          'Improved monitoring/visibility on build & infrastructure status',
        ],
        tags: ['Unreal Engine', 'Terraform', 'Ansible', 'Azure', 'JS/TS'],
      },
    ],
    projects: {
      deilist: {
        title: 'Deilist: And Nothing Remains',
        role: 'Gameplay Programmer (C++)',
        genreTags: ['3D', 'Action', 'Boss Fight', 'Narrative'],
        facts: { team: '14 people', platform: 'PC', duration: '3 months' },
        pitch: 'A boss-fight action game with narrative aspects. Player faces a Celestial of Observation. Released on Steam.',
        contributions: ['C++ gameplay state machine', '3Cs (character, camera, controls)', 'Shooting & special attack system'],
        details: {
          description: "Year-5 capstone project — a boss-fight action game where you play as 'End', born to end the world, facing Celaena, a Celestial of Observation. The game blends combat with narrative cinematics and intro sequences.",
          challenges: [
            'Working in pure C++ while the other two developers used Blueprint — required clean interfaces between the two',
            'Designing a state machine flexible enough for complex boss AI patterns and player abilities',
            'Scheduling constraints: 2 out of 3 devs were on apprenticeships, limiting collaboration time',
          ],
          learnings: [
            'Production-grade C++ gameplay architecture in Unreal Engine 5',
            'Bridging C++ and Blueprint workflows in a team setting',
            'Ownership of the full player experience: character feel, camera, and combat feedback',
          ],
          team: '14 people (3 developers)',
          duration: '3 months — apprenticeship project, 2025-26',
        },
      },
      koi: {
        title: 'Koi',
        role: 'Gameplay Programmer (C#)',
        genreTags: ['2D', 'Platformer', 'Puzzle', 'Single-player'],
        facts: { team: '11 people', platform: 'PC', duration: 'Student project' },
        pitch: 'A 2D platformer & puzzle game built around a painting/tableau placement mechanic and sequencing puzzles.',
        contributions: ['Built a sequencer for designers to author cinematics autonomously'],
        details: {
          description: 'A 2D platformer & puzzle game built in Year 4 with a larger team. The core mechanic revolves around placing paintings into the world — the player drops tableaux to manipulate the environment and solves sequencing puzzles (place painting A to reach something, then painting B to progress).',
          challenges: [
            'Designing a cinematic sequencer tool that game designers could use without touching code',
            'Supporting complex puzzle logic where the order of painting placement matters',
          ],
          learnings: [
            'Building tools that empower non-programmers (designers authored all cinematics themselves)',
            'Working in a larger, multi-discipline team with a more structured pipeline',
          ],
          team: '11 people',
          duration: 'Student project, 2024-25',
        },
      },
      frei: {
        title: 'Frei',
        role: 'Gameplay Programmer (C#)',
        genreTags: ['2D', 'Arena Fighter', 'Free for all', 'Fast paced'],
        facts: { team: '~12 people', platform: 'PC', duration: '13 weeks' },
        pitch: 'A fast-paced 2D arena fighter — up to four weird wizards throwing their pets at each other.',
        contributions: ['Custom character physics with state machine', 'Heavy focus on game feel', 'Character-select screen', 'Round transitions'],
        details: {
          description: "A 13-week multidisciplinary project (~12 people from IIM + audio partners) — a fast-paced 2D couch arena fighter where up to four 'weird wizards' throw their pets at each other. Tagline: easy to learn, hard to master; chaos control.",
          challenges: [
            'Crafting custom character physics that feel snappy and responsive (no built-in physics)',
            "Tuning game feel ('the toy') — the gap between functional and fun",
            'Coordinating builds and releases for a 12-person multidisciplinary team',
          ],
          learnings: [
            'State machines for character controllers with complex state transitions',
            "The importance of game feel — iterating on 'the toy' until it clicks",
            'Design patterns in C# (singletons, inheritance hierarchies) for cleaner architecture',
            'Managing regular build releases for playtesting',
          ],
          team: '~12 people (game design, programming, art, production, sound)',
          duration: '13 weeks, 2023-24',
        },
      },
      shadowbound: {
        title: 'ShadowBound',
        role: 'Gameplay Programmer (C#)',
        genreTags: ['2D', 'Card Game', 'Roguelike', 'Puzzle'],
        facts: { team: '9 people', platform: 'PC & Mobile', duration: '1 month' },
        pitch: 'A Slay-the-Spire-style card roguelike with classes, published on the Google Play Store.',
        contributions: ['Built A to Z and published on Google Play Store', 'Moved from hand-rolled animation to proper tweening'],
        details: {
          description: 'The first project I consider of real quality — a Slay-the-Spire-style card roguelike with character classes, built from scratch and published on the Google Play Store.',
          challenges: [
            'Shipping a complete game solo — from design to store publication',
            'Learning proper animation techniques (tweening) after hitting the limits of hand-rolled approaches',
          ],
          learnings: [
            'End-to-end game development and the Google Play publishing pipeline',
            'The value of using proper tools (tweening libraries) over reinventing the wheel',
          ],
          team: '9 people',
          duration: '1 month, 2023',
        },
      },
      webgl: {
        title: 'WebGL Portfolio Game',
        role: 'Solo Developer',
        genreTags: ['2D', 'Cinematic', 'Interactive CV', 'Solo'],
        facts: { team: 'Solo', platform: 'Browser (WebGL)', duration: '1 month' },
        pitch: 'A cinematic mini-game embedded in a portfolio — a warrior runs through the woods narrating the job search. Playable right here in your browser.',
        contributions: ['Full solo development', 'Interactive project showcase mechanic'],
        embedTitle: 'Play the WebGL portfolio game',
        details: {
          description: "A personal summer project — a small cinematic Unity game exported to WebGL, made to find an internship and embedded directly in a portfolio website. A warrior runs through the woods narrating 'I'm looking for an internship…'; the player walks through stands for each game project.",
          challenges: [
            'Making a WebGL build that loads fast enough to serve as a portfolio landing page',
            "Designing interactive 'stands' that showcase each project without breaking the narrative flow",
          ],
          learnings: [
            'Unity WebGL export and browser-based delivery',
            'Blending interactive gameplay with portfolio presentation',
          ],
          team: 'Solo',
          duration: '1 month, summer 2024',
        },
      },
    },
    about: {
      bio: 'I am a gameplay programmer who builds the systems that make games feel good — from custom character physics and state machines to quests, dialogue and tools. I care about game feel, clean architecture, and tools that make designers and artists autonomous.',
      interests: [
        { label: 'Esports', detail: 'League of Legends — team captain, 2024 French university champions' },
        { label: 'Combat Sports', detail: 'Muay Thai (+ 7 years of competitive judo)' },
        { label: 'Games', detail: 'JRPGs & turn-based games (Persona, Dragon Quest)' },
      ],
    },
    education: {
      school: 'IIM (Institut de l\'Internet et du Multimedia)',
      location: 'Paris',
      program: 'Game Programming — 5-year program',
      years: '2021 — 2026',
      details: 'Work-study (apprenticeship) for the final two years.',
      coursework: ['C++', 'C#', 'Unreal Engine', 'Unity', 'Blueprint', 'Git', '2D/3D Math'],
    },
    contact: {
      heading: "Let's work together",
    },
  },

  fr: {
    hero: {
      name: 'Leandro Benites',
      title: 'Programmeur Gameplay',
      oneLiner: "Programmeur gameplay, 2+ ans d'expérience en studio à développer des jeux live en Lua/Luau (Roblox), C# (Unity) et C++ (Unreal).",
    },
    featured: {
      title: 'Les Légendaires',
      subtitle: 'Roblox — Jeu sous licence lié au long-métrage',
      metricLabel: 'visites sur Roblox',
      genreTags: ['3D', 'MMORPG', 'Multijoueur', 'Réalisé chez RIVRS'],
      facts: { team: '13 personnes', platform: 'PC & Mobile', duration: '4 mois' },
      contributions: [
        'Système de quêtes — infrastructure complète + interface de quêtes',
        'Système de dialogues en jeu',
        'Tous les PNJ et PNJ marchands',
        'Outils de pathfinding pour guider le joueur',
        'Outils de création pour les artistes du studio',
      ],
      tags: ['Lua/Luau', 'Roblox Studio', 'Multijoueur', 'Client/Serveur', 'Mobile/PC'],
      context: 'Adaptation officielle du long-métrage Les Légendaires (BD française). Développé en partenariat avec PAN.',
      details: {
        description: "Les Légendaires est un jeu Roblox sous licence, lié au long-métrage de la franchise de BD française, développé en partenariat avec PAN (le studio derrière le film). Au lancement du projet, RIVRS a réuni toute son équipe française sur ce seul titre — ce qui en a fait la production phare du studio.",
        challenges: [
          'Concevoir un système de quêtes assez flexible pour que les designers créent du contenu sans toucher au code',
          'Gérer la synchronisation multijoueur des quêtes, PNJ et dialogues entre client et serveur',
          'Livrer sur mobile et PC avec des performances et une UX cohérentes',
          'Composer avec les contraintes créatives de PAN sur une licence',
        ],
        learnings: [
          'Architecturer des systèmes gameplay scalables que des non-programmeurs peuvent étendre',
          'Les patterns réseau client/serveur pour du multijoueur temps réel sur Roblox',
          'Travailler dans un pipeline sous licence — boucles de validation, chartes de marque, deadlines',
        ],
        role: 'Programmeur Gameplay chez RIVRS',
        team: "Toute l'équipe française réunie sur ce projet",
        duration: 'Juil. 2024 → Aujourd\'hui',
      },
    },
    experience: [
      {
        company: 'RIVRS',
        role: 'Programmeur Gameplay',
        type: 'Alternance → Temps plein',
        dates: 'Juil. 2024 → Aujourd\'hui',
        location: 'Télétravail (Rennes)',
        highlights: [
          'Responsable du système de quêtes, des dialogues, des PNJ et du pathfinding sur Les Légendaires (2M+ visites)',
          'Forte autonomie sur plusieurs expériences UGC live sur Roblox',
          'Développe actuellement un roguelike non encore sorti sur Roblox (temps plein)',
        ],
      },
      {
        company: 'Focus Entertainment',
        role: 'Assistant DevOps (Stage)',
        type: 'Stage — 6 mois',
        dates: 'Janv. 2024 → Juin 2024',
        location: 'Paris',
        highlights: [
          "Mise en place d'un service CI/CD à l'échelle du groupe pour les builds Unreal Engine",
          'Infrastructure as Code : Terraform, Ansible (AWX), QuickBuild',
          'Cloud Microsoft Azure, scripting en JavaScript/TypeScript',
          "Amélioration du monitoring et de la visibilité sur l'état des builds et de l'infrastructure",
        ],
        tags: ['Unreal Engine', 'Terraform', 'Ansible', 'Azure', 'JS/TS'],
      },
    ],
    projects: {
      deilist: {
        title: 'Deilist: And Nothing Remains',
        role: 'Programmeur Gameplay (C++)',
        genreTags: ['3D', 'Action', 'Combat de boss', 'Narratif'],
        facts: { team: '14 personnes', platform: 'PC', duration: '3 mois' },
        pitch: "Un jeu d'action à combats de boss avec une dimension narrative. On affronte une Céleste de l'Observation. Sorti sur Steam.",
        contributions: ['Machine à états gameplay en C++', '3C (personnage, caméra, contrôles)', "Système de tir et d'attaque spéciale"],
        details: {
          description: "Projet de fin d'études (5e année) — un jeu d'action à combats de boss où l'on incarne « End », né pour mettre fin au monde, face à Celaena, une Céleste de l'Observation. Le jeu mêle combat, cinématiques narratives et séquences d'introduction.",
          challenges: [
            'Travailler en C++ pur alors que les deux autres développeurs utilisaient Blueprint — il fallait des interfaces propres entre les deux',
            "Concevoir une machine à états assez flexible pour des patterns d'IA de boss complexes et les capacités du joueur",
            'Contraintes de planning : 2 développeurs sur 3 étaient en alternance, ce qui limitait le temps de collaboration',
          ],
          learnings: [
            'Architecture gameplay C++ de qualité production sous Unreal Engine 5',
            'Faire le pont entre les workflows C++ et Blueprint en équipe',
            "Responsabilité de toute l'expérience joueur : feeling du personnage, caméra et feedback de combat",
          ],
          team: '14 personnes (3 développeurs)',
          duration: "3 mois — projet d'alternance, 2025-26",
        },
      },
      koi: {
        title: 'Koi',
        role: 'Programmeur Gameplay (C#)',
        genreTags: ['2D', 'Plateforme', 'Puzzle', 'Solo'],
        facts: { team: '11 personnes', platform: 'PC', duration: 'Projet étudiant' },
        pitch: 'Un jeu de plateforme et de puzzle en 2D construit autour d\'un système de placement de tableaux et d\'énigmes de séquençage.',
        contributions: ["Création d'un séquenceur permettant aux designers d'écrire les cinématiques en autonomie"],
        details: {
          description: 'Un jeu de plateforme et de puzzle 2D réalisé en 4e année avec une équipe plus large. La mécanique centrale repose sur le placement de tableaux dans le monde — le joueur dépose des tableaux pour manipuler l\'environnement et résout des énigmes de séquençage (placer le tableau A pour atteindre un objet, puis le tableau B pour progresser).',
          challenges: [
            'Concevoir un outil de séquenceur cinématique utilisable par les designers sans toucher au code',
            'Gérer une logique de puzzle complexe où l\'ordre de placement des tableaux compte',
          ],
          learnings: [
            'Créer des outils qui rendent les non-programmeurs autonomes (les designers ont écrit eux-mêmes toutes les cinématiques)',
            'Travailler dans une équipe pluridisciplinaire plus grande, avec un pipeline plus structuré',
          ],
          team: '11 personnes',
          duration: 'Projet étudiant, 2024-25',
        },
      },
      frei: {
        title: 'Frei',
        role: 'Programmeur Gameplay (C#)',
        genreTags: ['2D', 'Combat en arène', 'Chacun pour soi', 'Nerveux'],
        facts: { team: '~12 personnes', platform: 'PC', duration: '13 semaines' },
        pitch: 'Un jeu de combat en arène 2D nerveux — jusqu\'à quatre sorciers loufoques se lancent leurs familiers à la figure.',
        contributions: ['Physique de personnage custom avec machine à états', 'Fort accent sur le game feel', 'Écran de sélection des personnages', 'Transitions entre les manches'],
        details: {
          description: 'Un projet pluridisciplinaire de 13 semaines (~12 personnes de l\'IIM + partenaires audio) — un jeu de combat en arène 2D « canapé » nerveux où jusqu\'à quatre « sorciers loufoques » se lancent leurs familiers. Tagline : facile à prendre en main, difficile à maîtriser ; le contrôle dans le chaos.',
          challenges: [
            'Créer une physique de personnage custom au feeling réactif et nerveux (sans physique intégrée)',
            'Régler le game feel (« le toy ») — l\'écart entre le fonctionnel et le fun',
            'Coordonner les builds et les releases pour une équipe pluridisciplinaire de 12 personnes',
          ],
          learnings: [
            'Les machines à états pour des contrôleurs de personnage aux transitions complexes',
            'L\'importance du game feel — itérer sur « le toy » jusqu\'au déclic',
            'Les design patterns en C# (singletons, hiérarchies d\'héritage) pour une architecture plus propre',
            'Gérer des releases régulières pour les playtests',
          ],
          team: '~12 personnes (game design, programmation, art, production, son)',
          duration: '13 semaines, 2023-24',
        },
      },
      shadowbound: {
        title: 'ShadowBound',
        role: 'Programmeur Gameplay (C#)',
        genreTags: ['2D', 'Jeu de cartes', 'Roguelike', 'Puzzle'],
        facts: { team: '9 personnes', platform: 'PC & Mobile', duration: '1 mois' },
        pitch: 'Un rogue-like de cartes façon Slay the Spire avec des classes, publié sur le Google Play Store.',
        contributions: ['Conçu de A à Z et publié sur le Google Play Store', "Passage de l'animation faite main à du tweening propre"],
        details: {
          description: "Le premier projet que je considère d'une vraie qualité — un rogue-like de cartes façon Slay the Spire avec des classes de personnages, construit de zéro et publié sur le Google Play Store.",
          challenges: [
            'Livrer un jeu complet en solo — du design à la publication sur le store',
            "Apprendre des techniques d'animation propres (tweening) après avoir atteint les limites du fait-main",
          ],
          learnings: [
            'Le développement de jeu de bout en bout et le pipeline de publication Google Play',
            "L'intérêt d'utiliser les bons outils (bibliothèques de tweening) plutôt que de réinventer la roue",
          ],
          team: '9 personnes',
          duration: '1 mois, 2023',
        },
      },
      webgl: {
        title: 'WebGL Portfolio Game',
        role: 'Développeur Solo',
        genreTags: ['2D', 'Cinématique', 'CV interactif', 'Solo'],
        facts: { team: 'Solo', platform: 'Navigateur (WebGL)', duration: '1 mois' },
        pitch: 'Un mini-jeu cinématique intégré à un portfolio — un guerrier traverse les bois en narrant sa recherche de stage. Jouable directement dans le navigateur.',
        contributions: ['Développement solo complet', 'Mécanique de présentation interactive des projets'],
        embedTitle: 'Jouer au mini-jeu portfolio WebGL',
        details: {
          description: "Un projet personnel d'été — un petit jeu Unity cinématique exporté en WebGL, créé pour trouver un stage et intégré directement dans un site portfolio. Un guerrier traverse les bois en narrant « Je cherche un stage… » ; le joueur traverse des stands pour chacun de ses projets.",
          challenges: [
            "Faire un build WebGL qui charge assez vite pour servir de page d'accueil de portfolio",
            'Concevoir des « stands » interactifs qui présentent chaque projet sans casser le fil narratif',
          ],
          learnings: [
            "L'export WebGL d'Unity et la diffusion dans le navigateur",
            'Mêler gameplay interactif et présentation de portfolio',
          ],
          team: 'Solo',
          duration: '1 mois, été 2024',
        },
      },
    },
    about: {
      bio: "Je suis un programmeur gameplay qui construit les systèmes qui rendent les jeux agréables à jouer — de la physique de personnage custom et des machines à états aux quêtes, dialogues et outils. J'attache de l'importance au game feel, à une architecture propre et aux outils qui rendent designers et artistes autonomes.",
      interests: [
        { label: 'Esport', detail: 'League of Legends — capitaine d\'équipe, champions universitaires de France 2024' },
        { label: 'Sports de combat', detail: 'Muay-thaï (+ 7 ans de judo en compétition)' },
        { label: 'Jeux', detail: 'JRPG et jeux au tour par tour (Persona, Dragon Quest)' },
      ],
    },
    education: {
      school: 'IIM (Institut de l\'Internet et du Multimédia)',
      location: 'Paris',
      program: 'Programmation de jeux vidéo — cursus de 5 ans',
      years: '2021 — 2026',
      details: 'En alternance sur les deux dernières années.',
      coursework: ['C++', 'C#', 'Unreal Engine', 'Unity', 'Blueprint', 'Git', 'Maths 2D/3D'],
    },
    contact: {
      heading: 'Travaillons ensemble',
    },
  },
}

// =============================================================================
// LABELS D'INTERFACE (titres de sections, boutons, badges...)
// =============================================================================

export const ui = {
  en: {
    nav: { experience: 'Experience', projects: 'Projects', about: 'About', contact: 'Contact' },
    cv: 'Download CV',
    cvShort: 'CV',
    langToggle: 'Passer en français',
    sections: {
      featured: 'Featured Project',
      experience: 'Experience',
      projects: 'Projects',
      about: 'Beyond Code',
      education: 'Education',
    },
    featured: { flagship: '⭐ Flagship title', more: 'See full details →' },
    card: { playable: '▶ Playable', steam: 'On Steam', itch: 'itch.io', more: 'See details →' },
    modal: {
      built: 'What I built',
      challenges: 'Challenges',
      learned: 'What I learned',
      close: 'Close',
      play: 'Play in your browser',
      playSub: 'Loads the WebGL build right here',
      steam: 'Get it on Steam →',
      itch: 'View on itch.io →',
    },
    contact: { footer: '© 2026 Leandro Benites' },
  },
  fr: {
    nav: { experience: 'Expérience', projects: 'Projets', about: 'À propos', contact: 'Contact' },
    cv: 'Télécharger le CV',
    cvShort: 'CV',
    langToggle: 'Switch to English',
    sections: {
      featured: 'Projet phare',
      experience: 'Expérience',
      projects: 'Projets',
      about: 'Au-delà du code',
      education: 'Formation',
    },
    featured: { flagship: '⭐ Titre phare', more: 'Voir les détails →' },
    card: { playable: '▶ Jouable', steam: 'Sur Steam', itch: 'itch.io', more: 'Voir les détails →' },
    modal: {
      built: "Ce que j'ai construit",
      challenges: 'Défis',
      learned: "Ce que j'ai appris",
      close: 'Fermer',
      play: 'Jouer dans le navigateur',
      playSub: 'Charge le build WebGL ici même',
      steam: 'Disponible sur Steam →',
      itch: 'Voir sur itch.io →',
    },
    contact: { footer: '© 2026 Leandro Benites' },
  },
}

// =============================================================================
// ASSEMBLAGE : fusionne le texte d'une langue avec les assets neutres.
// =============================================================================

function buildFeatured(lang) {
  return { ...featuredAssets, ...text[lang].featured }
}

function buildProjects(lang) {
  return projectOrder.map((id) => ({
    id,
    ...projectAssets[id],
    ...text[lang].projects[id],
  }))
}

function buildHeroLinks(lang) {
  return [
    { label: 'LinkedIn', url: LINKS.linkedin, icon: 'linkedin' },
    { label: 'GitHub', url: LINKS.github, icon: 'github' },
    { label: 'Itch.io', url: LINKS.itchio, icon: 'itchio' },
    { label: ui[lang].cvShort, url: CV[lang], icon: 'cv', download: true },
    { label: 'Email', url: `mailto:${LINKS.email}`, icon: 'email' },
  ]
}

function buildContactLinks() {
  return [
    { label: 'LinkedIn', url: LINKS.linkedin },
    { label: 'GitHub', url: LINKS.github },
    { label: 'Itch.io', url: LINKS.itchio },
  ]
}

// Construit l'objet `content` complet pour une langue donnee.
export function getContent(lang) {
  const t = text[lang]
  return {
    hero: { ...t.hero, links: buildHeroLinks(lang), cv: CV[lang] },
    featured: buildFeatured(lang),
    experience: t.experience,
    projects: buildProjects(lang),
    about: t.about,
    education: t.education,
    contact: {
      ...t.contact,
      email: LINKS.email,
      phone: LINKS.phone,
      links: buildContactLinks(),
    },
  }
}

export const languages = ['en', 'fr']
export const defaultLanguage = 'en'
