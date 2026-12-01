import type { Port } from "@/lib/ports/schema";

export const kingdomHeartsChainOfMemoriesDecomp: Port = {
  schema: "port",
  id: "kingdom-hearts-chain-of-memories-decomp",
  title: "Kingdom Hearts: Chain of Memories Decompilation",
  game: "Kingdom Hearts: Chain of Memories",
  developers: ["Pheenoh"],
  publisher: "Square Enix",
  originalYear: 2004,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  wip: true,
  release: { version: null, date: null },
  sources: ["https://github.com/Pheenoh/khcom"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  summary: "Kingdom Hearts: Chain of Memories is a 2004 action role-playing game developed by Square Enix and Jupiter and published by Square Enix in collaboration with Disney Interactive for the Game Boy Advance (GBA). The second game in the Kingdom Hearts series, it is a direct sequel to Kingdom Hearts whose ending is set about a year before the events of Kingdom Hearts II. Chain of Memories follows Sora and his friends as they explore Castle Oblivion while battling Organization XIII, a new group of antagonists.",
  summaryEs: "Kingdom Hearts: Chain of Memories es un videojuego japonés creado exclusivamente para Game Boy Advance por Square Enix. El juego retoma la historia donde acaba Kingdom Hearts para PlayStation 2 y los primeros 50-60 días de Kingdom Hearts 358/2 Days. Su secuela inmediata es Kingdom Hearts II.",
  notes:
    "Decompilation of Kingdom Hearts: Chain of Memories (Game Boy Advance). A research codebase; it requires game files from a copy you own.",
  notesEs:
    "Decompilación de Kingdom Hearts: Chain of Memories (Game Boy Advance). Código de investigación; requiere archivos del juego de una copia que poseas.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Kingdom%20Hearts%20-%20Chain%20of%20Memories%20(USA).png",
      alt: "Kingdom Hearts: Chain of Memories gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Boxarts/Kingdom%20Hearts%20-%20Chain%20of%20Memories%20(USA).png",
    alt: "Kingdom Hearts: Chain of Memories (box art)",
    credit: "Box art",
  },
};
