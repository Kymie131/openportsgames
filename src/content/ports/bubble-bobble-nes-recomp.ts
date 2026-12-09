import type { Port } from "@/lib/ports/schema";

export const bubbleBobbleNesRecomp: Port = {
  schema: "port",
  id: "bubble-bobble-nes-recomp",
  title: "Bubble Bobble Recompiled",
  game: "Bubble Bobble",
  developers: ["Junior-Jones"],
  publisher: "Taito",
  originalYear: 1986,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.1.0", date: "2026-08-27" },
  sources: ["https://github.com/Junior-Jones/Bubble-Bobble-NES-Static-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["Nintendo Entertainment System"],
  summary: "Bubble Bobble is a 1986 platform video game developed and published by Taito for arcades. It was released in North America by Romstar and in Europe by Electrocoin. Players control Bub and Bob, two dragons who set out to save their girlfriends from a world called the Cave of Monsters. In each level, Bub and Bob must defeat every enemy present by trapping them in bubbles and popping them. The enemies will then turn into bonus items when they hit the ground. There are 100 levels total, each becoming progressively more difficult.",
  summaryEs: "Bubble Bobble es un videojuego de plataformas creado por Taito que ha sido lanzado en múltiples soportes. La primera versión fue creada para máquinas recreativas en el año 1986.",
  notes:
    "Static recompilation of Bubble Bobble (NES) for Windows 10 and 11. The ROM is not included, so you need your own copy.",
  notesEs:
    "Recompilación estática de Bubble Bobble (NES) para Windows 10 y 11. No incluye la ROM, así que necesitas tu propia copia.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Junior-Jones/Bubble-Bobble-NES-Static-Recomp/releases/download/v1.1.0/Bubble-Bobble-NES-Static-Recomp-Windows-v1.1.0.zip",
      size: "1.4 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Bubble%20Bobble%20(Europe)%20(Virtual%20Console).png",
    alt: "Bubble Bobble (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Snaps/Bubble%20Bobble%20(Europe)%20(Virtual%20Console).png",
      alt: "Bubble Bobble (screenshot)",
      credit: "Libretro",
    },
  ],
};
