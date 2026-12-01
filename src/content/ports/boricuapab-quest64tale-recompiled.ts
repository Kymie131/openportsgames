import type { Port } from "@/lib/ports/schema";

export const boricuapabQuest64taleRecompiled: Port = {
  schema: "port",
  id: "boricuapab-quest64tale-recompiled",
  title: "Quest 64 (Quest 64 Tale: Recompiled)",
  game: "Quest 64",
  developers: ["boricuapab"],
  publisher: "Nintendo",
  originalYear: 1998,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.1.2", date: "2026-10-19" },
  sources: ["https://github.com/boricuapab/quest64tale-recompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/boricuapab/quest64tale-recompiled/releases/download/v1.1.6/quest64tale-recompiled-win_v1.1.6.zip",
      size: "21.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Quest%2064%20(USA).png",
      alt: "Quest 64 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Boxarts/Quest%2064%20(USA).png",
    alt: "Quest 64 (box art)",
    credit: "Box art",
  },
  summary: "Quest 64 is a role-playing video game (RPG) developed by Imagineer for the Nintendo 64. It was released in North America in June 1998 by THQ, Europe in September 1998 by Konami and Japan in July 1999 by Imagineer. It is the first role-playing video game released for the system in North America.",
  summaryEs: "Holy Magic Century lanzado como Quest 64 es un RPG de acción controlando un único personaje desarrollado por Imagineer y distribuido por THQ. Fue lanzado para Nintendo 64 en 1998 en Norteamérica y Europa, y Japón en 1999 bajo el título Eltale Monsters. El lanzamiento fue bastante ignorado debido principalmente al lanzamiento cercano de The Legend of Zelda: Ocarina of Time. La historia del juego ocurre en un mundo de fantasía donde el personaje controlado por el jugador es un aprendiz de mago llamado Ayron.",
  notes: "Quest 64: static recompilation by boricuapab for Windows. Bring your own copy of the game.",
  notesEs: "Quest 64: recompilación estática de boricuapab para Windows. Aporta tu propia copia del juego.",
};
