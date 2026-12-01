import type { Port } from "@/lib/ports/schema";

export const hk21xPgr2Recomp: Port = {
  schema: "port",
  id: "hk21x-pgr2-recomp",
  title: "Project Gotham Racing 2 (pgr2-recomp)",
  game: "Project Gotham Racing 2",
  developers: ["hk21x"],
  publisher: "Xbox Game Studios",
  originalYear: 2003,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.2", date: "2026-10-23" },
  sources: ["https://github.com/hk21x/pgr2-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  summary: "Project Gotham Racing 2 is a 2003 arcade-style racing video game developed by Bizarre Creations and published by Microsoft Game Studios. It was released exclusively for the Xbox in 2003 as the successor to 2001's Project Gotham Racing.",
  summaryEs: "Project Gotham Racing 2 es un videojuego de carreras desarrollado por Bizarre Creations y publicado por Microsoft Game Studios. Fue lanzado exclusivamente para Xbox en noviembre de 2003.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/hk21x/pgr2-recomp/releases/download/v1.6.3/PGR2Launcher.exe",
      size: "2.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Project%20Gotham%20Racing%202%20(USA).png",
      alt: "Project Gotham Racing 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Microsoft%20-%20Xbox/Named_Boxarts/Project%20Gotham%20Racing%202%20(USA).png",
    alt: "Project Gotham Racing 2 (box art)",
    credit: "libretro",
  },
  notes: "Project Gotham Racing 2: static recompilation by hk21x for Windows. Bring your own copy of the game.",
  notesEs: "Project Gotham Racing 2: recompilación estática de hk21x para Windows. Aporta tu propia copia del juego.",
};
