import type { Port } from "@/lib/ports/schema";

export const hk21xPgr1Recomp: Port = {
  schema: "port",
  id: "hk21x-pgr1-recomp",
  title: "Project Gotham Racing",
  game: "Project Gotham Racing",
  developers: ["hk21x"],
  publisher: "Xbox Game Studios",
  originalYear: 2001,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0", date: "2026-10-23" },
  sources: ["https://github.com/hk21x/pgr1-recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  summary: "Project Gotham Racing is a 2001 arcade-style racing video game developed by Bizarre Creations and published by Microsoft Game Studios, released exclusively for the Xbox console as a launch title. It serves as the spiritual successor to Bizarre's Metropolis Street Racer and retains the Kudos system, which awards points for driving skills and style, necessary for progression rather than solely finishing races in first place. Races occur across four real-world cities, featuring a total of 204 unique circuits.",
  summaryEs: "Project Gotham Racing (PGR) es un videojuego de carreras y el primero de la serie Project Gotham Racing, desarrollado por Bizarre Creations y publicado por Microsoft Game Studios para la consola de videojuegos Xbox. Fue lanzado el 9 de noviembre de 2001 en América del Norte y el 14 de marzo de 2002 en Europa.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/hk21x/pgr1-recomp/releases/download/v1.7/PGR1Launcher.exe",
      size: "2.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Project%20Gotham%20Racing%20(USA).png",
      alt: "Project Gotham Racing gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Microsoft%20-%20Xbox/Named_Boxarts/Project%20Gotham%20Racing%20(USA).png",
    alt: "Project Gotham Racing (box art)",
    credit: "libretro",
  },
  notes: "Project Gotham Racing: static recompilation by hk21x for Windows. Bring your own copy of the game.",
  notesEs: "Project Gotham Racing: recompilación estática de hk21x para Windows. Aporta tu propia copia del juego.",
};
