import type { Port } from "@/lib/ports/schema";

export const jfryyReshadowtower: Port = {
  schema: "port",
  id: "jfryy-reshadowtower",
  title: "Shadow Tower (reshadowtower)",
  game: "Shadow Tower",
  developers: ["JFryy"],
  publisher: "Agetec",
  originalYear: 1998,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3.2", date: "2026-11-19" },
  sources: ["https://github.com/JFryy/reshadowtower"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  summary: "Shadow Tower is a 1998 action role-playing video game developed by FromSoftware for the PlayStation. The game was originally released in Japan by FromSoftware on June 25, 1998 and in North America by Agetec on November 23, 1999. Shadow Tower shares many similarities with the King's Field series of video games. A sequel, Shadow Tower Abyss, was released for the PlayStation 2 exclusively in Japan.",
  summaryEs: "Shadow Tower es un videojuego de rol de acción de 1998 desarrollado por FromSoftware para PlayStation. El juego fue lanzado originalmente por FromSoftware en Japón el 25 de junio de 1998, y por Agetec en Norteamérica el 23 de noviembre de 1999. Shadow Tower comparte muchas similitudes con la serie de videojuegos King's Field. Una secuela, Shadow Tower Abyss, fue lanzada para la PlayStation 2 exclusivamente en Japón.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/JFryy/reshadowtower/releases/download/v0.2.0/ReShadowTower-0.2.0-windows-x64-setup.exe",
      size: "145.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Shadow%20Tower%20(USA).png",
      alt: "Shadow Tower gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Shadow%20Tower%20(USA).png",
    alt: "Shadow Tower (box art)",
    credit: "libretro",
  },
  notes: "Shadow Tower: static recompilation by JFryy for Windows. Bring your own copy of the game.",
  notesEs: "Shadow Tower: recompilación estática de JFryy para Windows. Aporta tu propia copia del juego.",
};
