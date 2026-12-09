import type { Port } from "@/lib/ports/schema";

export const kingdomHeartsComAndroid: Port = {
  schema: "port",
  id: "kingdom-hearts-com-android",
  title: "Kingdom Hearts: Chain of Memories (ReKHCoM)",
  game: "Kingdom Hearts: Chain of Memories",
  developers: ["MatyMeatBoy"],
  publisher: "Square Enix",
  originalYear: 2004,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android", "windows"],
  status: "alpha",
  release: { version: "1.9.14", date: "2026-10-21" },
  sources: ["https://github.com/MatyMeatBoy/ReKHCoM"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["Game Boy Advance"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/MatyMeatBoy/ReKHCoM/releases/download/v2.9/ReKHCoM-v2.9-android-beta.apk",
      size: "26.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/MatyMeatBoy/ReKHCoM/HEAD/docs/screenshots/achievement_unlock.png",
      alt: "Kingdom Hearts: Chain of Memories port screenshot",
      credit: "MatyMeatBoy/ReKHCoM",
    },
    {
      src: "https://raw.githubusercontent.com/MatyMeatBoy/ReKHCoM/HEAD/docs/screenshots/achievement_unlock2.png",
      alt: "Kingdom Hearts: Chain of Memories port screenshot",
      credit: "MatyMeatBoy/ReKHCoM",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Boxarts/Kingdom%20Hearts%20-%20Chain%20of%20Memories%20(USA).png",
    alt: "Kingdom Hearts: Chain of Memories (box art)",
    credit: "Box art",
  },
  summary: "Kingdom Hearts: Chain of Memories is a 2004 action role-playing game developed by Square Enix and Jupiter and published by Square Enix in collaboration with Disney Interactive for the Game Boy Advance (GBA). The second game in the Kingdom Hearts series, it is a direct sequel to Kingdom Hearts whose ending is set about a year before the events of Kingdom Hearts II. Chain of Memories follows Sora and his friends as they explore Castle Oblivion while battling Organization XIII, a new group of antagonists.",
  summaryEs: "Kingdom Hearts: Chain of Memories es un videojuego japonés creado exclusivamente para Game Boy Advance por Square Enix. El juego retoma la historia donde acaba Kingdom Hearts para PlayStation 2 y los primeros 50-60 días de Kingdom Hearts 358/2 Days. Su secuela inmediata es Kingdom Hearts II.",
  notes: "Android alpha of the Kingdom Hearts: Chain of Memories decompilation, with widescreen support and optional touch controls. Bring your own cartridge.",
  notesEs: "Alpha para Android de la descompilación de Kingdom Hearts: Chain of Memories, con pantalla ancha y controles táctiles opcionales. Aporta tu propio cartucho.",
};
