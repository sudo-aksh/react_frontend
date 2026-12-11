export const HATS = [
  { id: "party", name: "Festival Cone", emoji: "🥳", price: 0, color: "#ff477e" },
  { id: "crown", name: "Shonen Crown", emoji: "👑", price: 30, color: "#ffd166" },
  { id: "explorer", name: "Hero Cap", emoji: "🧢", price: 40, color: "#3b82f6" },
  { id: "wizard", name: "Arcane Hat", emoji: "🧙", price: 60, color: "#9333ea" },
  { id: "viking", name: "Mecha Helm", emoji: "🛡️", price: 70, color: "#cbd5e1" },
  { id: "halo", name: "Spirit Halo", emoji: "😇", price: 90, color: "#fde047" }
];

export const SKINS = [
  {
    id: "classic",
    name: "Hero Baaren",
    emoji: "🐻",
    price: 0,
    fur: "#a1622b",
    furShade: "#754116",
    furDark: "#1c1018",
    belly: "#fde2b8",
    scarf: "#ef233c",
    scarfShade: "#b91c1c",
    scarfBorder: "#1c1018",
    eyeColor: "#f59e0b",
    aura: "rgba(255, 214, 10, 0.28)"
  },
  {
    id: "honey",
    name: "Super Honey Aura",
    emoji: "⚡",
    price: 40,
    fur: "#f59e0b",
    furShade: "#d97706",
    furDark: "#1c1018",
    belly: "#fef08a",
    scarf: "#fb7185",
    scarfShade: "#e11d48",
    scarfBorder: "#1c1018",
    eyeColor: "#22d3ee",
    aura: "rgba(250, 204, 21, 0.55)"
  },
  {
    id: "frost",
    name: "Yuki Ice Spirit",
    emoji: "❄️",
    price: 55,
    fur: "#e0f2fe",
    furShade: "#bae6fd",
    furDark: "#0f172a",
    belly: "#ffffff",
    scarf: "#06b6d4",
    scarfShade: "#0e7490",
    scarfBorder: "#0f172a",
    eyeColor: "#38bdf8",
    aura: "rgba(56, 189, 248, 0.4)"
  },
  {
    id: "royal",
    name: "Phantom Star",
    emoji: "🔮",
    price: 75,
    fur: "#7e22ce",
    furShade: "#581c87",
    furDark: "#140824",
    belly: "#f3e8ff",
    scarf: "#f43f5e",
    scarfShade: "#be123c",
    scarfBorder: "#140824",
    eyeColor: "#fde047",
    aura: "rgba(192, 132, 252, 0.5)"
  },
  {
    id: "ninja",
    name: "Shinobi Shadow",
    emoji: "🥷",
    price: 95,
    fur: "#334155",
    furShade: "#1e293b",
    furDark: "#090d16",
    belly: "#e2e8f0",
    scarf: "#facc15",
    scarfShade: "#ca8a04",
    scarfBorder: "#090d16",
    eyeColor: "#fb7185",
    aura: "rgba(244, 63, 94, 0.42)"
  }
];

export const WORLDS = [
  {
    id: "turtletown",
    arcTag: "ARC 01 • LAGOON",
    name: "Turtletown & Crystalline Lagoon",
    shortName: "Turtletown",
    emoji: "🐢",
    theme: "turtletown",
    reward: 60,
    tapsNeeded: 3,
    targetEmoji: "🫧",
    actionVerb: "Burst Lagoon Seal!",
    lockedText: "3 Lagoon Bubbles sealing cage",
    description:
      "Dive into the Crystalline Lagoon and burst all 3 Purple-Honey bubbles to break Barnaby Bear's seal!",
    bearName: "Barnaby Bear",
    bearEmoji: "🐻",
    wish: "Happy Birthday, Virat!! May your year be packed with epic anime-level wins, sunny adventures, and legendary treasures!"
  },
  {
    id: "snow",
    arcTag: "ARC 02 • FROST PEAK",
    name: "Snow Valley",
    shortName: "Snow Valley",
    emoji: "❄️",
    theme: "snow",
    reward: 60,
    tapsNeeded: 3,
    targetEmoji: "🧊",
    actionVerb: "Shatter Ice Crystal!",
    lockedText: "Frozen under 3 Ice Blocks",
    description:
      "Dash up the frozen shrine and shatter the 3 enchanted ice crystals trapping Frosty Bear!",
    bearName: "Frosty Bear",
    bearEmoji: "🐻‍❄️",
    wish: "Stay unstoppable, stay sharp, and keep unlocking new power levels every single day, Virat!!"
  },
  {
    id: "desert",
    arcTag: "ARC 03 • GOLDEN DUNES",
    name: "Beemothep Desert",
    shortName: "Desert",
    emoji: "🏜️",
    theme: "desert",
    reward: 60,
    tapsNeeded: 3,
    targetEmoji: "🪲",
    actionVerb: "Unlock Scarab Gate!",
    lockedText: "3 Ancient Scarab Seals",
    description:
      "Cross the sunlit desert ruins and activate all 3 ancient scarab seals to open the golden chamber!",
    bearName: "Pyramid Bear",
    bearEmoji: "🐪",
    wish: "Wishing you shining moments, unstoppable laughter, and main-character energy all year, Virat!"
  },
  {
    id: "giant",
    arcTag: "ARC 04 • COLOSSUS",
    name: "Giant House",
    shortName: "Giant House",
    emoji: "🧸",
    theme: "giant",
    reward: 60,
    tapsNeeded: 3,
    targetEmoji: "🪜",
    actionVerb: "Leap Mega Block!",
    lockedText: "3 Giant Toy Blocks high",
    description:
      "Parkour across colossal anime-scale furniture and leap 3 mega blocks to save Toy Bear!",
    bearName: "Toy Bear",
    bearEmoji: "🧱",
    wish: "Dream HUGE, never quit on a boss fight, and have the coolest birthday ever, Champ!"
  },
  {
    id: "hive",
    arcTag: "FINAL BOSS ARC",
    name: "The Hive — Boss Peak",
    shortName: "The Hive",
    emoji: "🟣",
    theme: "hive",
    reward: 100,
    tapsNeeded: 5,
    targetEmoji: "⚡",
    actionVerb: "ULTIMATE STOMP!",
    lockedText: "Boss HP: 5 / 5",
    description:
      "CLIMAX BATTLE!! Unleash 5 Ultimate Stomps on the giant Purple Honey Demon Blob to free King Bear!",
    bearName: "King Bear",
    bearEmoji: "👑",
    wish: "ALL HAIL HERO VIRAT!! Every Arc cleared! Head to the Gift Vault for Big Bro's Legendary Finale!"
  }
];

export const BAAREN_CHEERS = [
  "Otanjobi Omedeto, Virat!! Let's power up today!!",
  "Your Big Bro unlocked a whole Anime Birthday Arc just for you!",
  "Unleash METEOR STOMP in Coin Dash to crush Purple Honey!",
  "Grab Super Honey Aura or Shinobi Shadow in the Hero Shop!",
  "5 glowing candles are waiting for your birthday wish in the Vault!"
];

export const MINI_GAME_LEVELS = [
  {
    id: "turtletown",
    name: "1. Turtletown Meadows",
    skyTop: "#38bdf8",
    skyBottom: "#dcfce7",
    platTop: "#52b788",
    platBody: "#8d5524",
    accent: "#2d6a4f",
    platforms: [
      { x: 0, y: 360, w: 840, h: 40 },
      { x: 95, y: 288, w: 135, h: 20 },
      { x: 280, y: 230, w: 130, h: 20 },
      { x: 470, y: 278, w: 140, h: 20 },
      { x: 650, y: 215, w: 145, h: 20 },
      { x: 435, y: 150, w: 145, h: 20 },
      { x: 650, y: 102, w: 160, h: 22 }
    ],
    coins: [
      { x: 145, y: 254, type: "coin" },
      { x: 190, y: 254, type: "coin" },
      { x: 345, y: 194, type: "honey" },
      { x: 520, y: 244, type: "coin" },
      { x: 565, y: 244, type: "coin" },
      { x: 720, y: 180, type: "honey" },
      { x: 485, y: 116, type: "coin" },
      { x: 530, y: 116, type: "coin" }
    ],
    blobs: [
      { x: 260, y: 334, minX: 210, maxX: 430, vx: 1.5 },
      { x: 490, y: 252, minX: 475, maxX: 585, vx: -1.35 },
      { x: 665, y: 189, minX: 652, maxX: 770, vx: 1.45 }
    ],
    goal: { x: 715, y: 56 }
  },
  {
    id: "snow",
    name: "2. Snow Valley Peaks",
    skyTop: "#0284c7",
    skyBottom: "#e0f2fe",
    platTop: "#bae6fd",
    platBody: "#0369a1",
    accent: "#0c4a6e",
    platforms: [
      { x: 0, y: 360, w: 840, h: 40 },
      { x: 140, y: 294, w: 120, h: 20 },
      { x: 320, y: 240, w: 115, h: 20 },
      { x: 130, y: 180, w: 125, h: 20 },
      { x: 335, y: 126, w: 135, h: 20 },
      { x: 535, y: 175, w: 130, h: 20 },
      { x: 660, y: 98, w: 155, h: 22 }
    ],
    coins: [
      { x: 185, y: 260, type: "coin" },
      { x: 375, y: 206, type: "coin" },
      { x: 192, y: 145, type: "honey" },
      { x: 382, y: 92, type: "coin" },
      { x: 424, y: 92, type: "coin" },
      { x: 600, y: 140, type: "honey" },
      { x: 560, y: 324, type: "coin" },
      { x: 610, y: 324, type: "coin" }
    ],
    blobs: [
      { x: 290, y: 334, minX: 220, maxX: 520, vx: 1.9 },
      { x: 145, y: 154, minX: 132, maxX: 230, vx: 1.2 },
      { x: 545, y: 149, minX: 537, maxX: 640, vx: -1.5 }
    ],
    goal: { x: 720, y: 52 }
  },
  {
    id: "hive",
    name: "3. Purple Honey Hive",
    skyTop: "#4c1d95",
    skyBottom: "#e9d5ff",
    platTop: "#ffca3a",
    platBody: "#6b21a8",
    accent: "#3b0764",
    platforms: [
      { x: 0, y: 360, w: 840, h: 40 },
      { x: 75, y: 290, w: 115, h: 20 },
      { x: 255, y: 235, w: 115, h: 20 },
      { x: 435, y: 185, w: 115, h: 20 },
      { x: 260, y: 125, w: 120, h: 20 },
      { x: 470, y: 292, w: 145, h: 20 },
      { x: 655, y: 110, w: 155, h: 22 }
    ],
    coins: [
      { x: 130, y: 256, type: "coin" },
      { x: 312, y: 200, type: "honey" },
      { x: 492, y: 150, type: "coin" },
      { x: 320, y: 90, type: "honey" },
      { x: 525, y: 258, type: "coin" },
      { x: 570, y: 258, type: "coin" },
      { x: 680, y: 324, type: "coin" },
      { x: 725, y: 324, type: "honey" }
    ],
    blobs: [
      { x: 220, y: 334, minX: 190, maxX: 420, vx: 2.2 },
      { x: 520, y: 334, minX: 460, maxX: 780, vx: -2.1 },
      { x: 445, y: 159, minX: 437, maxX: 526, vx: 1.4 },
      { x: 495, y: 266, minX: 472, maxX: 590, vx: -1.6 }
    ],
    goal: { x: 718, y: 64 }
  }
];
