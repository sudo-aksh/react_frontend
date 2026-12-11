export const HATS = [
  { id: "party", name: "Party Hat", emoji: "🥳", price: 0, color: "#ff595e" },
  { id: "crown", name: "Birthday Crown", emoji: "👑", price: 30, color: "#ffca3a" },
  { id: "explorer", name: "Explorer Cap", emoji: "🧢", price: 40, color: "#3a86ff" },
  { id: "wizard", name: "Wizard Hat", emoji: "🧙", price: 60, color: "#9d4edd" },
  { id: "viking", name: "Viking Helm", emoji: "🛡️", price: 70, color: "#adb5bd" },
  { id: "halo", name: "Shicka Halo", emoji: "😇", price: 90, color: "#ffd94a" }
];

export const SKINS = [
  {
    id: "classic",
    name: "Classic Baaren",
    emoji: "🐻",
    price: 0,
    fur: "#8b5a2b",
    furDark: "#4e2f12",
    belly: "#e6b98a",
    scarf: "#e63946",
    scarfBorder: "#7d1520"
  },
  {
    id: "honey",
    name: "Golden Honey",
    emoji: "🍯",
    price: 40,
    fur: "#e0911b",
    furDark: "#7c4d00",
    belly: "#ffe8a3",
    scarf: "#ff595e",
    scarfBorder: "#7d1520"
  },
  {
    id: "frost",
    name: "Snow Valley Bear",
    emoji: "🐻‍❄️",
    price: 55,
    fur: "#e8f4fc",
    furDark: "#4b7b9e",
    belly: "#ffffff",
    scarf: "#00b4d8",
    scarfBorder: "#03045e"
  },
  {
    id: "royal",
    name: "Royal Bear",
    emoji: "🟣",
    price: 75,
    fur: "#6c464f",
    furDark: "#2b1620",
    belly: "#f3e8ff",
    scarf: "#9d4edd",
    scarfBorder: "#3c096c"
  },
  {
    id: "ninja",
    name: "Shadow Ninja",
    emoji: "🥷",
    price: 95,
    fur: "#2f3542",
    furDark: "#12151c",
    belly: "#ced6e0",
    scarf: "#ffca3a",
    scarfBorder: "#7c4d00"
  }
];

export const WORLDS = [
  {
    id: "turtletown",
    name: "Turtletown & Crystalline Lagoon",
    shortName: "Turtletown",
    emoji: "🐢",
    theme: "turtletown",
    reward: 60,
    tapsNeeded: 3,
    targetEmoji: "🫧",
    actionVerb: "Pop Lagoon Bubble",
    lockedText: "3 Lagoon Bubbles sealing cage",
    description:
      "Dive into the Crystalline Lagoon and pop all 3 purple-honey bubbles to unlock Barnaby Bear's golden cage!",
    bearName: "Barnaby Bear",
    bearEmoji: "🐻",
    wish: "Happy Birthday, Virat! May this year bring awesome adventures, sunny days, and hidden treasures around every corner!"
  },
  {
    id: "snow",
    name: "Snow Valley",
    shortName: "Snow Valley",
    emoji: "❄️",
    theme: "snow",
    reward: 60,
    tapsNeeded: 3,
    targetEmoji: "🧊",
    actionVerb: "Smash Ice Block",
    lockedText: "Frozen under 3 Ice Blocks",
    description:
      "Race down icy peaks and smash the 3 enchanted ice blocks freezing Frosty Bear's cabin!",
    bearName: "Frosty Bear",
    bearEmoji: "🐻‍❄️",
    wish: "Stay cool, stay fearless, and keep crushing every level in life, Virat! Have an epic birthday!"
  },
  {
    id: "desert",
    name: "Beemothep Desert",
    shortName: "Desert",
    emoji: "🏜️",
    theme: "desert",
    reward: 60,
    tapsNeeded: 3,
    targetEmoji: "🪲",
    actionVerb: "Activate Scarab Seal",
    lockedText: "3 Ancient Scarab Seals",
    description:
      "Explore the golden dunes and activate all 3 glowing pyramid scarabs to open the treasure vault!",
    bearName: "Pyramid Bear",
    bearEmoji: "🐪",
    wish: "Wishing you golden memories, big laughs, and victory in everything you chase this year, Virat!"
  },
  {
    id: "giant",
    name: "Giant House",
    shortName: "Giant House",
    emoji: "🧸",
    theme: "giant",
    reward: 60,
    tapsNeeded: 3,
    targetEmoji: "🪜",
    actionVerb: "Climb Toy Block",
    lockedText: "3 Giant Toy Blocks high",
    description:
      "Leap across colossal kitchen tables and climb 3 giant toy blocks to reach Toy Bear on the top shelf!",
    bearName: "Toy Bear",
    bearEmoji: "🧱",
    wish: "Dream GIANT, play bold, and never stop exploring—Happy Birthday, Champ!"
  },
  {
    id: "hive",
    name: "The Hive — Boss Peak",
    shortName: "The Hive",
    emoji: "🟣",
    theme: "hive",
    reward: 100,
    tapsNeeded: 5,
    targetEmoji: "👾",
    actionVerb: "Stomp Purple Honey Boss!",
    lockedText: "Boss HP: 5 / 5",
    description:
      "Final showdown! Stomp the giant Purple Honey Blob 5 times to purify the kingdom and rescue King Bear!",
    bearName: "King Bear",
    bearEmoji: "👑",
    wish: "ALL HAIL VIRAT! You conquered every world in Super Bear Birthday Adventure! Go claim Big Bro's Grand Gift!"
  }
];

export const BAAREN_CHEERS = [
  "Happy Birthday, Virat! Tap me anytime for coin sparkles!",
  "Your Big Bro built Bear Village just for your birthday!",
  "Try Ground Pound (STOMP) in Coin Dash to smash Purple Honey!",
  "Equip new hats in the Shop—I wear them in the mini-game too!",
  "Shicka says there are 5 birthday candles waiting in the Gift tab!"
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
