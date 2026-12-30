export type Project = {
  id: number; title: string; category: string; type: "video" | "image"; file: string; src: string;
  description: string;
  /** Cut-out headline lines, top left and bottom right. */
  top: string[]; bottom: string[]; tags: [string, string];
};

export const projects: Project[] = [
  {
    "id": 27,
    "title": "DOOMSCROLLERS Skate Ad",
    "category": "3D",
    "type": "video",
    "file": "DLM Skate Ad",
    "src": "/assets/videos/DLM Skate Ad.mp4",
    "description": "A 3D animated skatepark ad for the DOOMSCROLLERS rhythm game.",
    "top": [
      "skate",
      "or scroll"
    ],
    "bottom": [
      "the DOOM",
      "ad"
    ],
    "tags": [
      "25 second spot",
      "3D animation"
    ]
  },
  {
    "id": 1,
    "title": "Fittrack Ad",
    "category": "3D",
    "type": "video",
    "file": "Fittrack Ad V2",
    "src": "/assets/videos/Fittrack Ad V2.mp4",
    "description": "An ad for a watch brand, showcasing its design. Made in Blender.",
    "top": [
      "time to",
      "move"
    ],
    "bottom": [
      "Fittrack"
    ],
    "tags": [
      "watch ad",
      "made in Blender"
    ]
  },
  {
    "id": 18,
    "title": "DLM! DJ Animation",
    "category": "3D",
    "type": "video",
    "file": "DJ scene13mb",
    "src": "/assets/videos/DJ scene13mb.mp4",
    "description": "A 3D animation of a DLM! (DJ) performing at a party. Modelled, animated and set designed by me in Blender.",
    "top": [
      "DLM!",
      "on deck"
    ],
    "bottom": [
      "live at",
      "the party"
    ],
    "tags": [
      "character animation",
      "made in Blender"
    ]
  },
  {
    "id": 23,
    "title": "Music Visualizer",
    "category": "Motion Graphics",
    "type": "video",
    "file": "Lockup! Web optimized",
    "src": "/assets/videos/Lockup! Web optimized.mp4",
    "description": "A fun PinkPantheress inspired visualizer. Made in After Effects.",
    "top": [
      "press"
    ],
    "bottom": [
      "lockup!"
    ],
    "tags": [
      "music visualizer",
      "After Effects"
    ]
  },
  {
    "id": 20,
    "title": "Adhesus Phone Skins",
    "category": "Motion Graphics",
    "type": "video",
    "file": "Phone Spread 1080 by 1350",
    "src": "/assets/videos/Phone Spread 1080 by 1350.mp4",
    "description": "Graphics for Adhesus, showcasing their light and dark Phone skins. Made with Photoshop and Blender.",
    "top": [
      "stick",
      "with it"
    ],
    "bottom": [
      "Adhesus"
    ],
    "tags": [
      "phone skins",
      "Photoshop + Blender"
    ]
  },
  {
    "id": 22,
    "title": "DanceFloor",
    "category": "3D",
    "type": "video",
    "file": "DanceFloor BTS",
    "src": "/assets/videos/DanceFloor BTS.mp4",
    "description": "Level design made in Blender and After Effects. Shown from wireframe and clay through render and compositing to the final loop.",
    "top": [
      "build the",
      "floor"
    ],
    "bottom": [
      "then",
      "dance"
    ],
    "tags": [
      "level design",
      "wireframe to final"
    ]
  },
  {
    "id": 24,
    "title": "DOOMSCROLLERS Art",
    "category": "Graphic Design",
    "type": "image",
    "file": "Game interface",
    "src": "/assets/images/Game interface.png",
    "description": "Designed the interface and visual gameplay system for the DOOMSCROLLERS rhythm game.",
    "top": [
      "the feed"
    ],
    "bottom": [
      "fights",
      "back"
    ],
    "tags": [
      "game interface",
      "UI + art"
    ]
  },
  {
    "id": 25,
    "title": "Nescafe Commission",
    "category": "Motion Graphics",
    "type": "video",
    "file": "Nescafe Airtime Example",
    "src": "/assets/videos/Nescafe Airtime Example.mp4",
    "description": "A promotional motion graphics advertisement for Nescafe Airtime. Made in After Effects.",
    "top": [
      "coffee",
      "break"
    ],
    "bottom": [
      "Nescafé"
    ],
    "tags": [
      "airtime promo",
      "After Effects"
    ]
  },
  {
    "id": 26,
    "title": "El Padrino Logo Animation",
    "category": "Motion Graphics",
    "type": "video",
    "file": "El Padrino Logo Anim",
    "src": "/assets/videos/El Padrino Logo Anim.mp4",
    "description": "A sleek logo animation for El Padrino. Made in After Effects.",
    "top": [
      "el"
    ],
    "bottom": [
      "Padrino"
    ],
    "tags": [
      "logo animation",
      "After Effects"
    ]
  },
  {
    "id": 21,
    "title": "Now Playing Motion",
    "category": "Motion Graphics",
    "type": "video",
    "file": "Dlm2 Doomscrollers",
    "src": "/assets/videos/Dlm2 Doomscrollers.mp4",
    "description": "Designed motion graphics for the DOOMSCROLLERS campaign. Made in After Effects.",
    "top": [
      "now"
    ],
    "bottom": [
      "playing"
    ],
    "tags": [
      "music campaign",
      "After Effects"
    ]
  },
  {
    "id": 2,
    "title": "Adventure Time",
    "category": "3D",
    "type": "video",
    "file": "Adventure Time 12fps",
    "src": "/assets/videos/Adventure Time 12fps.mp4",
    "description": "A 3D scene inspired by the Adventure Time series. Made with Blender.",
    "top": [
      "what time",
      "is it?"
    ],
    "bottom": [
      "Adventure",
      "Time"
    ],
    "tags": [
      "fan scene",
      "made in Blender"
    ]
  },
  {
    "id": 9,
    "title": "Lord's Achievers Award",
    "category": "3D",
    "type": "video",
    "file": "Lord's achievers",
    "src": "/assets/videos/Lord's achievers.mp4",
    "description": "3D trophy and background design for an award ceremony. Made with After Effects.",
    "top": [
      "and the",
      "award"
    ],
    "bottom": [
      "goes to"
    ],
    "tags": [
      "Lord's Achievers",
      "3D trophy"
    ]
  },
  {
    "id": 3,
    "title": "FJJ Brand",
    "category": "3D",
    "type": "image",
    "file": "Y2k 4",
    "src": "/assets/images/Y2k 4.jpg",
    "description": "Logo design and 3D visual language for a clothing brand.",
    "top": [
      "FJJ"
    ],
    "bottom": [
      "Y2K"
    ],
    "tags": [
      "clothing brand",
      "3D logo"
    ]
  },
  {
    "id": 17,
    "title": "Audio Jungle",
    "category": "3D",
    "type": "image",
    "file": "CDJ scene",
    "src": "/assets/images/CDJ scene.png",
    "description": "Modeled music equipment and CDJ environment design.",
    "top": [
      "audio"
    ],
    "bottom": [
      "jungle"
    ],
    "tags": [
      "environment",
      "modelled gear"
    ]
  },
  {
    "id": 4,
    "title": "Tv Wall",
    "category": "3D",
    "type": "video",
    "file": "LoadingLowQual",
    "src": "/assets/videos/LoadingLowQual.mp4",
    "description": "TV wall installation design with dynamic screen animations.",
    "top": [
      "the wall"
    ],
    "bottom": [
      "is on"
    ],
    "tags": [
      "TV installation",
      "dynamic screens"
    ]
  },
  {
    "id": 5,
    "title": "Stormtrooper and Qbert",
    "category": "Digital Art",
    "type": "video",
    "file": "Stormtrooper and Qbert",
    "src": "/assets/videos/Stormtrooper and Qbert.mp4",
    "description": "A lone stormtrooper and Qbert in a surreal landscape.",
    "top": [
      "trooper"
    ],
    "bottom": [
      "meets",
      "Q*bert"
    ],
    "tags": [
      "digital art",
      "surreal"
    ]
  },
  {
    "id": 6,
    "title": "Ghost Bunny",
    "category": "3D",
    "type": "video",
    "file": "Ghost Bunny",
    "src": "/assets/videos/Ghost Bunny.mp4",
    "description": "Ghost Bunny, an original character design and 3D rig.",
    "top": [
      "ghost"
    ],
    "bottom": [
      "bunny"
    ],
    "tags": [
      "original character",
      "3D"
    ]
  },
  {
    "id": 8,
    "title": "TRACE Live with Fireboy",
    "category": "Motion Graphics",
    "type": "video",
    "file": "Fireboy 34",
    "src": "/assets/videos/Fireboy 34.mp4",
    "description": "Motion graphics visuals for live concert performance.",
    "top": [
      "Fireboy"
    ],
    "bottom": [
      "live on",
      "TRACE"
    ],
    "tags": [
      "stage visuals",
      "motion graphics"
    ]
  },
  {
    "id": 11,
    "title": "Event Teaser (LIVE MIX)",
    "category": "3D",
    "type": "video",
    "file": "Event Signboard Teaser",
    "src": "/assets/videos/Event Signboard Teaser.mp4",
    "description": "A teaser video for LIVE MIX, a daytime event. Blends a 3D signboard with 2D typography.",
    "top": [
      "outside"
    ],
    "bottom": [
      "LIVE MIX"
    ],
    "tags": [
      "event teaser",
      "3D + 2D"
    ]
  },
  {
    "id": 12,
    "title": "Bet9ja Top 10",
    "category": "Graphic Design",
    "type": "image",
    "file": "Bet9ja Top 10",
    "src": "/assets/images/Bet9ja Top 10.jpg",
    "description": "Graphic system for top 10 television broadcasting.",
    "top": [
      "top 10"
    ],
    "bottom": [
      "Bet9ja"
    ],
    "tags": [
      "TV graphic",
      "graphic design"
    ]
  },
  {
    "id": 13,
    "title": "Glenfiddich Campaign",
    "category": "Motion Graphics",
    "type": "video",
    "file": "Glenfiddich",
    "src": "/assets/videos/Glenfiddich.mp4",
    "description": "A motion graphics piece for a Glenfiddich promotional campaign.",
    "top": [
      "neat"
    ],
    "bottom": [
      "Glen-",
      "fiddich"
    ],
    "tags": [
      "campaign",
      "motion graphics"
    ]
  },
  {
    "id": 14,
    "title": "Stages of Construction",
    "category": "Motion Graphics",
    "type": "video",
    "file": "Stages of Contruction infographic - Nestoil",
    "src": "/assets/videos/Stages of Contruction infographic - Nestoil.mp4",
    "description": "An infographic animation showing the stages of construction for Nestoil.",
    "top": [
      "ground",
      "up"
    ],
    "bottom": [
      "Nestoil"
    ],
    "tags": [
      "infographic",
      "motion graphics"
    ]
  },
  {
    "id": 15,
    "title": "Trace Live with Johnny Drille",
    "category": "Motion Graphics",
    "type": "video",
    "file": "Trace Live with Johnny Drille",
    "src": "/assets/videos/Trace Live with Johnny Drille.mp4",
    "description": "Motion graphics stage visuals for live performance with Johnny Drille.",
    "top": [
      "Johnny"
    ],
    "bottom": [
      "Drille",
      "live"
    ],
    "tags": [
      "stage visuals",
      "TRACE Live"
    ]
  },
  {
    "id": 16,
    "title": "Trace Live with Ruger",
    "category": "Digital Art",
    "type": "image",
    "file": "Trace Live Ruger",
    "src": "/assets/images/Trace Live Ruger.jpg",
    "description": "Stage visual direction for live performance with RUGER.",
    "top": [
      "Ruger"
    ],
    "bottom": [
      "live"
    ],
    "tags": [
      "stage visuals",
      "TRACE Live"
    ]
  },
  {
    "id": 19,
    "title": "These Days Visualizer",
    "category": "Motion Graphics",
    "type": "video",
    "file": "These Days Visualizer",
    "src": "/assets/videos/These Days Visualizer.mp4",
    "description": "Visualizer for music track. Made in After Effects.",
    "top": [
      "these"
    ],
    "bottom": [
      "days"
    ],
    "tags": [
      "music visualizer",
      "After Effects"
    ]
  },
  {
    "id": 10,
    "title": "9ine 9ine",
    "category": "3D",
    "type": "image",
    "file": "9ine 9ine",
    "src": "/assets/images/9ine 9ine.jpg",
    "description": "3D brand identity and logo design.",
    "top": [
      "9ine"
    ],
    "bottom": [
      "9ine"
    ],
    "tags": [
      "brand logo",
      "3D"
    ]
  },
  {
    "id": 7,
    "title": "VAMOS",
    "category": "Digital Art",
    "type": "image",
    "file": "Vamos1",
    "src": "/assets/images/Vamos1.jpg",
    "description": "Digital art inspired by claymation and stop motion animation.",
    "top": [
      "VAMOS"
    ],
    "bottom": [
      "vamos!"
    ],
    "tags": [
      "digital art",
      "clay look"
    ]
  }
] as Project[];

export const projectById = (id: number) => projects.find((p) => p.id === id)!;
