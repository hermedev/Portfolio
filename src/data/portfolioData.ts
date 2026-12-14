export interface ProjectProgress {
  percent: number;
  phase: string;
  completed: string[];
  inProgress: string[];
  planned: string[];
  buildNote?: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Studio Project' | 'Indie / WebGL' | 'Indie Game' | 'Prototype';
  company?: string;
  status?: 'Released' | 'In Development';
  tagline: string;
  genre: string;
  platforms: string[];
  techStack: string[];
  image: string;
  featured: boolean;
  overview: string;
  keyContributions: string[];
  progress?: ProjectProgress;
  screenshots?: { src: string; alt: string; caption: string }[];
  architectureHighlights: {
    title: string;
    description: string;
  }[];
  links: {
    label: string;
    url: string;
    type: 'webgl' | 'youtube' | 'github' | 'unityplay' | 'download' | 'external';
  }[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  type: 'Work' | 'Course' | 'Education';
  summary: string;
  achievements: string[];
  technologies: string[];
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/**
 * Morris Arena playable build.
 * Paste your Google Drive share link here and make sure the file is set to
 * "Anyone with the link can view". While this is empty, the download button
 * is hidden so visitors never hit a dead link.
 */
const MORRIS_ARENA_BUILD_URL = 'https://drive.google.com/file/d/1JrHTBVOzSU0dsFni-iZQPORfLc9RsY1k/view?usp=sharing';

export const MIDHUN_INFO = {
  name: "Midhun Babu B",
  handle: "hermedev",
  title: "Unity Game Developer",
  tagline: "Unity developer focused on gameplay systems, multiplayer features, and mobile games.",
  phone: "+91 7560855307",
  email: "midhun123tvm@gmail.com",
  location: "Trivandrum, Kerala, India",
  linkedIn: "https://www.linkedin.com/in/midhun-babu-2a3749276/",
  github: "https://github.com/hermedev",
  photo: asset("assets/midhun/midhun_photo.jpg"),
  resumePdf: asset('MIDHUN_BABU_Resume.pdf'),
  summary: "Unity Game Developer with nearly 2 years of experience building 2D and 3D games for mobile and WebGL. I focus on multiplayer systems and performance optimization, with studio work spanning networked board-game flow, MMORPG features, and mobile delivery gameplay."
};

export const PROJECTS: Project[] = [
  {
    id: "tokyo-ludo",
    title: "Tokyo Ludo",
    category: "Studio Project",
    company: "Carina Softlabs Inc.",
    tagline: "Multiplayer board game systems, from Photon Fusion migration to turn flow and reconnect handling.",
    genre: "Multiplayer Board Game",
    platforms: ["Mobile", "Multiplayer"],
    techStack: ["Unity", "C#", "Photon Fusion", "Photon PUN", "UI"],
    image: asset("assets/images/tokyo_ludo_logo.png"),
    featured: true,
    overview: "Tokyo Ludo is a multiplayer mobile board game developed at Carina Softlabs Inc. I worked on migrating multiplayer architecture from Photon PUN Master Client to Photon Fusion Shared Mode, including networked state synchronization, session management, and reconnection handling.",
    keyContributions: [
      "Migrated multiplayer architecture from Photon PUN Master Client to Photon Fusion Shared Mode.",
      "Redesigned networked state synchronization and session management, including reconnection handling.",
      "Built game UI and gameplay flow, including turn management and state transitions.",
      "Fixed multiplayer bugs and improved session stability during testing."
    ],
    architectureHighlights: [
      {
        title: "Multiplayer Turn Flow",
        description: "Worked on turn management and networked gameplay state across Photon sessions, including reconnection flow."
      },
      {
        title: "UI and State Feedback",
        description: "Connected gameplay states to clear UI feedback so players could understand active turns and valid actions."
      }
    ],
    links: [
      { label: "Carina Softlabs Inc.", url: "https://carinasoftlabs.com", type: "external" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.newgameinc.tokyoludo&hl=en_IN", type: "external" }
    ]
  },
  {
    id: "warvox",
    title: "Warvox",
    category: "Studio Project",
    company: "Carina Softlabs Inc.",
    tagline: "MMORPG systems spanning guild PvP, zone-based dungeon instancing, proximity voice, and combat iteration.",
    genre: "MMORPG / PvP Fantasy",
    platforms: ["PC", "Mobile", "Multiplayer"],
    techStack: ["Unity", "C#", "Mirror", "Photon", "URP", "VFX/SFX"],
    image: asset("assets/images/warvox_steam_header.jpg"),
    featured: true,
    overview: "Warvox is a fantasy MMORPG project at Carina Softlabs Inc. I contributed to PvP gameplay features, dungeon-related systems, proximity voice chat integration, and iteration on weapon skills.",
    keyContributions: [
      "Worked on Governor and Castle PvP features, including contract setup, defense rules, and validation logic.",
      "Built Governor and Castle PvP systems, including contract creation, defense terms, and validation.",
      "Implemented zone-based dungeon instancing for party gameplay.",
      "Integrated a proximity-based voice chat system.",
      "Worked on weapon skill balancing and VFX/SFX integration."
    ],
    architectureHighlights: [
      {
        title: "PvP Rules and Validation",
        description: "Built logic for guild contracts, defender setup, and rule checks around castle PvP flow."
      },
      {
        title: "Voice and Combat Iteration",
        description: "Worked on proximity voice behavior alongside weapon skill tuning and combat feedback."
      }
    ],
    links: [
      { label: "Studio Info", url: "https://carinasoftlabs.com", type: "external" },
      { label: "Steam Store", url: "https://store.steampowered.com/app/4206310/Warvox/", type: "external" }
    ]
  },
  {
    id: "cheezy-wheelz",
    title: "Cheezy Wheelz",
    category: "Studio Project",
    company: "Carina Softlabs Inc.",
    tagline: "Mobile open-world delivery gameplay, motorcycle handling, traffic AI, navigation, and performance work.",
    genre: "3D Open-World Delivery",
    platforms: ["Mobile", "3D Physics"],
    techStack: ["Unity", "C#", "Vehicle Physics", "AI", "NavMesh", "Addressables"],
    image: "",
    featured: true,
    overview: "Cheezy Wheelz is a mobile 3D food delivery game. My work focused on the delivery loop, motorcycle control feel, AI traffic/pedestrian behavior, minimap navigation, and mobile performance improvements.",
    keyContributions: [
      "Built a time-based delivery loop where delivery time and food temperature determine rewards.",
      "Extended a third-party motorcycle physics package with wheelie and drift mechanics.",
      "Developed pedestrian and traffic systems with intersection detection and dynamic path variation.",
      "Designed a real-time GPS and minimap navigation system for delivery routes.",
      "Optimized mobile performance with object pooling, Addressables, and dynamic NavMesh management."
    ],
    architectureHighlights: [
      {
        title: "Delivery Gameplay Loop",
        description: "Connected pickup, route guidance, delivery time and food temperature to the reward outcome."
      },
      {
        title: "Mobile Scene Optimization",
        description: "Applied object pooling, Addressables, and dynamic NavMesh management to the mobile project."
      }
    ],
    links: [
      { label: "Studio Showcase", url: "https://carinasoftlabs.com", type: "external" }
    ]
  },
  {
    id: "morris-arena",
    title: "Morris Arena",
    category: "Indie Game",
    status: "In Development",
    tagline: "A modern arena for the whole Morris family: seven variants, heuristic bot AI, pass & play, and Photon Fusion online matches.",
    genre: "Strategy Board Game",
    platforms: ["Android", "Mobile", "Online Multiplayer"],
    techStack: ["Unity 6", "C#", "UI Toolkit", "Photon Fusion 2", "Firebase", "DOTween"],
    image: asset("assets/midhun/morris_arena_cover.jpg"),
    featured: true,
    overview: "Morris Arena is a cross-platform Morris board game built in Unity 6 around one data-driven rules engine. Seven variants, from Three Men's Morris to Twelve Men's Morris, each load their own board layout and rule set from ScriptableObjects. Players can share a device, take on a heuristic bot at three difficulties, or play real-time online matches over Photon Fusion 2. Firebase handles accounts and cloud data, and the project is now in an active polish pass toward a store-ready build.",
    keyContributions: [
      "Designed and built the variant rules engine, mill detection, capture protection, and draw detection systems.",      "Implemented placement, movement, and flying phases across seven board configurations.",
      "Built the bot AI with variant-aware heuristics and Easy, Medium, and Hard difficulty tuning.",
      "Integrated Photon Fusion 2 rooms, room codes, host migration, and session reconnection.",
      "Built the UI Toolkit screen flow for menu, variant select, lobbies, HUD, and match results."
    ],
    screenshots: [
      {
        src: asset("assets/midhun/morris_screen_home.jpg"),
        alt: "Morris Arena home screen showing the battle arena, bot practice, friends, local 2 players, and daily tactic",
        caption: "Battle hub"
      },
      {
        src: asset("assets/midhun/morris_screen_boards.jpg"),
        alt: "Morris Arena choose board screen listing Seven, Nine, Ten, and Twelve Men's Morris with point and piece counts",
        caption: "Seven variants"
      },
      {
        src: asset("assets/midhun/morris_screen_match.jpg"),
        alt: "Morris Arena puzzle match in progress with blue and red pieces, task banner, and hint controls",
        caption: "Puzzle match"
      }
    ],
    progress: {
      percent: 72,
      phase: "Core game and online play are working — polishing audio, settings, and visual feedback.",
      completed: [
        "Seven Morris variants with a shared data-driven rules engine",
        "Placement, movement, flying, mills, captures, and draw detection",
        "Bot AI with three difficulty levels",
        "Local pass & play and Photon Fusion 2 online rooms",
        "Account sign-in, wallet, friends, leaderboard, and daily tactics"
      ],
      inProgress: [
        "Audio manager for placement, mill, capture, and UI sounds",
        "Settings and pause menu panels",
        "Saving unlocks, stats, and preferences between sessions"
      ],
      planned: [
        "Final FX pass: mill glow, capture trails, victory bursts",
        "Reconnection and disconnect overlays",
        "Store-ready build polish and localization"
      ],
      buildNote: "Android playtest build (APK). Download it on an Android phone, allow install from unknown sources, then run the APK. Online play needs an internet connection; bot matches work offline."
    },
    architectureHighlights: [
      {
        title: "Data-Driven Variants",
        description: "Each variant is a BoardConfiguration plus VariantRules ScriptableObject, so board layout, piece counts, and mill rules are configured rather than hard-coded per mode."
      },
      {
        title: "Mill & Capture Resolution",
        description: "MillDetector finds completed mills and CaptureManager applies mill protection rules, while DrawDetector hashes board state for threefold repetition and move-limit draws."
      },
      {
        title: "Networked Match Flow",
        description: "PhotonNetworkManager handles room codes, public lobbies, and host migration, while NetworkedBoardState synchronizes placements, moves, captures, and piece counts."
      },
      {
        title: "UI Toolkit Screen Flow",
        description: "Screens are UXML panels loaded at runtime with a shared USS theme and a back-stack router; DOTween's UI Toolkit module drives panel and result transitions."
      }
    ],
    links: [
      ...(MORRIS_ARENA_BUILD_URL
        ? [{ label: "Download playtest APK", url: MORRIS_ARENA_BUILD_URL, type: "download" as const }]
        : [])
    ]
  },
  {
    id: "game-2048",
    title: "2048 Game",
    category: "Indie / WebGL",
    tagline: "Playable Unity WebGL version of 2048 with tile movement, merging, score, and restart flow.",
    genre: "2D Board Puzzle",
    platforms: ["WebGL / Browser", "Mobile Friendly"],
    techStack: ["Unity", "C#", "WebGL", "2D Grid Logic", "PlayerPrefs"],
    image: asset("assets/midhun/game_2048.png"),
    featured: true,
    overview: "A Unity WebGL 2048 project built to practice grid logic, input handling, tile animation, scoring, and browser export.",
    keyContributions: [
      "Built tile-merging logic, grid movement, keyboard/swipe input, and restart flow.",
      "Added score tracking, game-over detection, and smooth tile movement.",
      "Exported the project to WebGL and tested it in browser."
    ],
    architectureHighlights: [
      {
        title: "Grid Logic",
        description: "Used a 2D grid structure to handle movement, merging, score changes, and game-over checks."
      }
    ],
    links: [
      { label: "Play 2048", url: "https://hermedev.github.io/2048-puzzle-play/", type: "webgl" },
      { label: "Source Code", url: "https://github.com/hermedev/2048-puzzle", type: "github" }
    ]
  },
  {
    id: "pen-fight",
    title: "Pen Fight",
    category: "Indie / WebGL",
    tagline: "A physics-based pen-flick duel: pull back to aim, then knock rivals off a classroom desk.",
    genre: "Physics-based party game",
    platforms: ["WebGL / Browser", "Desktop & Mobile"],
    techStack: ["Unity", "C#", "Rigidbody Physics", "Input System", "Bot AI"],
    image: asset("assets/midhun/pen_fight.png"),
    featured: false,
    overview: "Pen Fight is a Unity WebGL game about flicking pens across a classroom desk. Matches support 2–4 pens, solo play against bots, or local pass-and-play. Players pull back with a mouse or touch input to aim and set shot strength; the last pen on the desk wins. Bot opponents offer selectable difficulty levels.",
    keyContributions: [
      "Implemented pull-back aiming and shot-strength control for mouse and touch input.",
      "Built Rigidbody-based pen movement, desk collisions, and turn resolution.",
      "Added 2–4 player match setup, local pass-and-play, eliminations, and win detection.",
      "Developed bot shot planning with selectable difficulty levels."
    ],
    architectureHighlights: [
      {
        title: "Aim and Flick Controls",
        description: "Drag away from a pen to set shot direction and strength, then release to apply the physics-driven shot."
      },
      {
        title: "Match and Bot Flow",
        description: "The match manager advances turns, tracks pens that leave the desk, and ends when one remains; bots plan shots at configurable difficulty."
      }
    ],
    links: [
      { label: "Play Pen Fight", url: "https://hermedev.github.io/Pen-Fight-Play/", type: "webgl" },
      { label: "Source Code", url: "https://github.com/hermedev/Pen-Fight", type: "github" }
    ]
  },
  {
    id: "killzone",
    title: "KillZone",
    category: "Indie / WebGL",
    tagline: "2D action platformer prototype with movement, shooting, enemies, and simple level goals.",
    genre: "2D Action Platformer",
    platforms: ["PC / Mobile", "2D Platformer"],
    techStack: ["Unity", "C#", "2D Physics", "Animation", "Weapons"],
    image: asset("assets/midhun/killzone.png"),
    featured: true,
    overview: "KillZone is a 2D action platformer prototype made in Unity. It focuses on player movement, weapon handling, enemy behavior, and camera follow during combat.",
    keyContributions: [
      "Developed player movement with jumping, sliding, aiming, and shooting.",
      "Built enemy patrol and shooting behavior.",
      "Implemented camera follow and basic combat feedback."
    ],
    architectureHighlights: [
      {
        title: "2D Combat Loop",
        description: "Combined player aiming, enemy damage, projectiles, and impact feedback for a simple combat loop."
      }
    ],
    links: [
      { label: "Watch Gameplay", url: "https://youtu.be/AHaBcDjm4Qw", type: "youtube" }
    ]
  },
  {
    id: "driving-master",
    title: "Driving Master",
    category: "Indie / WebGL",
    tagline: "3D parking game prototype with vehicle controls, parking detection, timers, and obstacles.",
    genre: "3D Vehicle Simulator",
    platforms: ["Mobile / PC", "3D Physics"],
    techStack: ["Unity", "C#", "WheelCollider", "Triggers"],
    image: asset("assets/midhun/driving_master.png"),
    featured: true,
    overview: "Driving Master is a 3D parking simulator prototype focused on vehicle control, level progression, collision checks, and parking-zone completion.",
    keyContributions: [
      "Implemented car movement using Unity vehicle physics.",
      "Created parking zone checks for position, alignment, and stop state.",
      "Added level progression with timer and collision penalties."
    ],
    architectureHighlights: [
      {
        title: "Parking Validation",
        description: "Used trigger checks and angle validation to decide whether the vehicle was parked correctly."
      }
    ],
    links: [
      { label: "Watch Gameplay", url: "https://youtu.be/89gjgZfeGvE", type: "youtube" }
    ]
  },
  /*
  {
    id: "brick-breaker",
    title: "Brick Breaker",
    category: "Prototype",
    tagline: "Early Unity training project based on classic brick breaker mechanics.",
    genre: "Arcade / Physics 2D",
    platforms: ["Unity Play", "Browser"],
    techStack: ["Unity", "C#", "Physics 2D", "Unity Play"],
    image: asset("assets/midhun/brickbreaker.png"),
    featured: false,
    overview: "A small Unity Play project made while learning Unity basics. It covers paddle movement, ball physics, scoring, lives, and restart flow.",
    keyContributions: [
      "Built paddle movement, ball bounce behavior, score, and lives.",
      "Added simple effects and audio feedback when bricks are destroyed.",
      "Published the project to Unity Play."
    ],
    architectureHighlights: [
      {
        title: "Paddle Deflection",
        description: "Adjusted ball direction based on where it hits the paddle."
      }
    ],
    links: [
      { label: "Play on Unity Play", url: "https://play.unity.com/en/games/0000d80e-5106-460c-a98c-5f703e5e8348/brickbreacker", type: "unityplay" }
    ]
  },
  */
  {
    id: "rubiks-cube",
    title: "Rubik's Cube 3D",
    category: "Prototype",
    tagline: "3D puzzle prototype exploring cube face selection, rotation, and transform parenting.",
    genre: "3D Puzzle Prototype",
    platforms: ["PC / Prototype"],
    techStack: ["Unity", "C#", "Transforms", "Vector Math"],
    image: asset("assets/midhun/cube.png"),
    featured: false,
    overview: "A Unity prototype for practicing 3D transforms, runtime parenting, face selection, and rotation snapping.",
    keyContributions: [
      "Developed face selection and rotation pivot logic.",
      "Managed cube piece grouping, rotation, and snap alignment."
    ],
    architectureHighlights: [
      {
        title: "Temporary Pivot Grouping",
        description: "Groups selected cube pieces under a temporary pivot, rotates them, then returns them to the cube hierarchy."
      }
    ],
    links: [
      { label: "Play Rubik's Cube", url: "https://github.com/hermedev/Rubiks-Cube-Solver-play.git", type: "webgl" },
      { label: "Source Code", url: "https://github.com/hermedev/Rubiks-Cube-Solver.git", type: "github" }
    ]
  }
];

export const TECHNICAL_SKILLS = [
  {
    category: "Programming",
    description: "Core object-oriented programming, data structures, and algorithms.",
    skills: ["C#", "OOP", "Data Structures & Algorithms"]
  },
  {
    category: "Networking & Multiplayer",
    description: "Networked state synchronization, room systems, and client-server architecture.",
    skills: ["Photon PUN", "Photon Fusion", "Mirror"]
  },
  {
    category: "Unity Development",
    description: "Gameplay, UI, animation, and scene workflows.",
    skills: ["2D/3D Gameplay", "UI", "URP", "Cinemachine", "Animator"]
  },
  {
    category: "Performance",
    description: "Mobile frame budgeting, draw call reduction, and memory management.",
    skills: ["Unity Profiler", "Object Pooling", "Addressables", "Sprite Atlas"]
  },
  {
    category: "Version Control",
    description: "Source code versioning and repository management.",
    skills: ["Git", "GitHub"]
  }
];

export const WORK_HISTORY: Experience[] = [
  {
    role: "Unity Game Developer",
    company: "Carina Softlabs Inc",
    period: "November 2024 - August 2026",
    location: "Indore, India",
    type: "Work",
    summary: "Developed gameplay features for commercial Unity titles across multiplayer, mobile, and 3D projects.",
    achievements: [
      "Built and maintained gameplay systems spanning multiplayer sessions, combat, and vehicle-based delivery.",
      "Improved reliability and mobile performance through network debugging, object pooling, Addressables, and scene optimization."
    ],
    technologies: ["Unity", "C#", "Photon Fusion", "Photon PUN", "Mirror", "URP", "Addressables", "NavMesh"]
  },
  {
    role: "Unity Game Development Course",
    company: "Brototype",
    period: "2023 - 2024",
    location: "Trivandrum, India",
    type: "Course",
    summary: "Practical Unity and C# training through gameplay programming and prototype development.",
    achievements: [
      "Built 2D and 3D prototypes, including a playable 2048 WebGL game."
    ],
    technologies: ["Unity", "C#", "OOP", "Data Structures", "2D/3D Physics", "WebGL"]
  },
  {
    role: "Higher Secondary (Commerce)",
    company: "G.H.S.S. Kilimanoor",
    period: "2021 - 2023",
    location: "Trivandrum, India",
    type: "Education",
    summary: "Completed higher secondary education in Commerce with coursework in computer applications and business mathematics.",
    achievements: ["Foundation in computer applications, analytical problem solving, and quantitative skills."],
    technologies: ["Computer Applications", "Mathematics"]
  }
];
