import type { Port } from "@/lib/ports/schema";

export const SonicBattle: Port = {
  schema: "port",
  id: "sonic-battle",
  title: "Sonic Battle",
  game: "Sonic Battle",
  developers: ["cypressru"],
  publisher: "Unknown",
  originalYear: 2003,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/cypressru/SonicBattleDecomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Sonic%20Battle%20(USA)%20(En%2CJa%2CFr%2CDe%2CEs%2CIt).png",
      alt: "Sonic Battle gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Boxarts/Sonic%20Battle%20(Europe)%20(En,Ja,Fr,De,Es,It).png",
    alt: "Sonic Battle (box art)",
    credit: "Box art",
  },
  summary: "Sonic Battle is a 2003 fighting game developed by Sonic Team and published by Sega for the Game Boy Advance. It is the second fighting game in the Sonic the Hedgehog series, the first game being Sonic the Fighters. It was released in Japan in December 2003 and in North America and Europe in early 2004. The game received a mixed response from critics.",
  summaryEs: "Sonic Battle es un videojuego de lucha a modo batalla campal de la serie de Sonic the Hedgehog, desarrollado por Sonic Team y distribuido por THQ para el Game Boy Advance. Este es el segundo juego de lucha de Sonic; el primero es el juego arcade en 3D Sonic the Fighters.",
  notes: "Matching decompilation of Sonic Battle for Game Boy Advance.",
  notesEs: "Decompilación que coincide de Sonic Battle para Game Boy Advance.",
};
