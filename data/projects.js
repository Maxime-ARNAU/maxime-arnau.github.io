/* =========================================================
   VOS PROJETS
   - L'ordre de la liste = l'ordre d'affichage (le plus récent en premier).
   - Les filtres se construisent tout seuls à partir de ces données :
     un nouveau moteur apparaîtra automatiquement dans le filtre "Moteur".

   Champs d'un projet :
     slug       identifiant unique, utilisé dans l'adresse (minuscules, tirets)
     title      titre { fr, en }
     year       'y1' | 'y2' | 'y3' | 'y4' | 'internship' | 'personal' | 'jam'
     engine     nom du moteur, ex. 'Unreal Engine', 'Unity', 'Godot'
     teamSize   nombre de personnes (1 = solo). Filtre : Solo / 2 à 4 / 5 et +
     thumbnail  image de la mosaïque (format 16:9 conseillé, GIF accepté)
     preview    (optionnel) aperçu animé joué au survol de la carte :
                courte vidéo .mp4 sans son (3 à 5 s, conseillé) ou GIF
     banner     image de fond de la bannière (large, ex. 1920×800)
     pitch      { fr, en } — séparez les paragraphes par une ligne vide (\n\n)
     role       { fr: [...], en: [...] } — une ligne par contribution
     media      liste d'images / GIF / vidéos .mp4, ou { youtube: 'ID' }
     links      liens vers la build : type 'play' | 'download' | 'video' | 'source'
     example    true = projet d'exemple (badge jaune) — à supprimer
     hidden     true = projet masqué sans le supprimer
   ========================================================= */
window.PROJECTS = [
  {
    slug: 'garden-crossing',
    title: { fr: 'Garden Crossing', en: 'Garden Crossing' },
    year: 'y3',
    engine: 'Unreal Engine',
    teamSize: 8,
    thumbnail: 'assets/projects/garden-crossing/jardin.jpg',
    banner: 'assets/projects/garden-crossing/jardin.jpg',
    pitch: {
      fr: 'Garden Crossing est un jeu de plateforme 3D coloré à la troisième personne, mêlant aventure et nostalgie. Jouable seul, sur PC, à la manette comme au clavier-souris.\n\nKoko, un petit scarabée, veut s’emparer du plus beau fruit qu’il ait jamais vu. Mais il s’est blessé l’aile et ne peut plus s’envoler : il doit traverser un jardin parsemé d’obstacles et d’énigmes, en planant, grimpant, rebondissant et poussant des objets.',
      en: 'Garden Crossing is a colourful third-person 3D platformer mixing adventure and nostalgia. Single-player, on PC, with gamepad or mouse and keyboard.\n\nKoko, a little beetle, wants to grab the most beautiful fruit he has ever seen. But he has hurt his wing and can no longer fly: he must cross a garden full of obstacles and puzzles by gliding, climbing, bouncing and pushing objects.'
    },
    role: {
      fr: [
        'Programmation de l’escalade : Koko grimpe sur les surfaces prévues à cet effet',
        'Programmation de la poussée d’objets, utilisée dans les énigmes',
        'Intégration des animations du personnage (idle, course, saut, rebond)',
        'Création des menus : menu principal et menu bonus des objets à collectionner'
      ],
      en: [
        'Programmed climbing: Koko climbs the surfaces designed for it',
        'Programmed object pushing, used in the puzzles',
        'Integrated the character animations (idle, run, jump, bounce)',
        'Built the menus: main menu and bonus menu for collectibles'
      ]
    },
    media: [
      { src: 'assets/projects/garden-crossing/poussee.jpg', alt: { fr: 'Koko pousse une pierre dans un passage étroit', en: 'Koko pushing a stone through a narrow passage' } },
      { src: 'assets/projects/garden-crossing/poussee-prototype.jpg', alt: { fr: 'Premier prototype de la poussée d’objets', en: 'First prototype of object pushing' } },
      { src: 'assets/projects/garden-crossing/escalade-prototype.jpg', alt: { fr: 'Prototype de l’escalade sur un mur', en: 'Climbing prototype on a wall' } },
      { src: 'assets/projects/garden-crossing/menu-principal.jpg', alt: { fr: 'Menu principal du jeu', en: 'Main menu' } },
      { src: 'assets/projects/garden-crossing/koko-livre.jpg', alt: { fr: 'Koko sur un livre, dans la cabane', en: 'Koko standing on a book in the shed' } },
      { src: 'assets/projects/garden-crossing/camera-planche.jpg', alt: { fr: 'Koko sur une planche en équilibre, au-dessus des cubes de bois', en: 'Koko on a balancing plank above wooden blocks' } },
      { src: 'assets/projects/garden-crossing/camera-cabane.jpg', alt: { fr: 'Passage en hauteur dans la cabane', en: 'High walkway inside the shed' } },
      { src: 'assets/projects/garden-crossing/cabane.jpg', alt: { fr: 'L’établi de la cabane', en: 'The shed workbench' } },
      { src: 'assets/projects/garden-crossing/jardin-allee.jpg', alt: { fr: 'Allée du jardin', en: 'Garden path' } },
      { src: 'assets/projects/garden-crossing/jardin-bac.jpg', alt: { fr: 'Parcours dans les bacs du jardin', en: 'Route through the garden planters' } },
      { src: 'assets/projects/garden-crossing/carte.jpg', alt: { fr: 'Vue du dessus de la carte complète', en: 'Top-down view of the full map' } }
    ],
    links: []
  }
];
