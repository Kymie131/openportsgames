import type { Port } from "@/lib/ports/schema";

export const mattsgMm3Recomp: Port = {
  schema: "port",
  id: "mattsg-mm3-recomp",
  title: "Midtown Madness 3",
  game: "Midtown Madness 3",
  developers: ["MattSG"],
  publisher: "Microsoft Game Studios",
  originalYear: 2003,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "2026.11.01.5.1", date: "2026-11-01" },
  sources: ["https://github.com/MattSG/mm3-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  summary: "Midtown Madness 3 is a 2003 racing video game developed by Digital Illusions CE and published by Microsoft Game Studios for the Xbox. It is the third and currently to date, final game in the Midtown Madness series. A version for mobile phones, developed by BeTomorrow and published by In-Fusio, was released in 2004. This marked a change from the developer of the first two games, Angel Studios, which had moved on to work on the Midnight Club series.",
  summaryEs: "Midtown Madness 3 es un videojuego para Xbox, publicado en 2003. Es parte de la serie de videojuegos Midtown Madness. Por primera vez en la serie, el juego fue exclusivo de Xbox, con una versión de Windows rumoreada para un lanzamiento posterior, pero fue desechada en última instancia.",
  notes: "Midtown Madness 3: static recompilation by MattSG for Windows. Bring your own copy of the game.",
  notesEs: "Midtown Madness 3: recompilación estática de MattSG para Windows. Aporta tu propia copia del juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/MattSG/mm3-recomp/releases/download/v2026.11.01.5.1/mm3-builder-windows.exe",
      size: "11.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Midtown%20Madness%203%20(USA).png",
      alt: "Midtown Madness 3 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/47/Midtown_Madness_3_Coverart.png",
    alt: "Midtown Madness 3 (box art)",
    credit: "Wikipedia",
  },
};
