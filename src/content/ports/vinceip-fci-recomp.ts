import type { Port } from "@/lib/ports/schema";

export const vinceipFciRecomp: Port = {
  schema: "port",
  id: "vinceip-fci-recomp",
  title: "Far Cry Instincts (fci-recomp)",
  game: "Far Cry Instincts",
  developers: ["VinceIP"],
  publisher: "Unknown",
  originalYear: 2005,
  portType: "recompilation",
  genre: "open-world",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-10-22" },
  sources: ["https://github.com/VinceIP/fci-recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  summary: "Far Cry Instincts is a 2005 first-person shooter game developed and published by Ubisoft for the Xbox. A remake of the original Microsoft Windows version of Far Cry, Instincts is less open-ended and more linear, due to the console's reduced processing power which prevents the full rendering of the Windows version's vast islands and landscape. However, Instincts adds new multiplayer modes, weapons, and 'feral abilities', the latter being reflected in the modified storyline. Ports of the game for the PlayStation 2 and GameCube were also planned, but were ultimately cancelled.",
  summaryEs: "Far Cry Instincts es un videojuego de disparos en primera persona desarrollado por Ubisoft Montreal y Crytek, y publicado por Ubisoft para Xbox y Xbox 360. Esta adaptación a consola del original Far Cry publicado anteriormente para Windows se diferencia de este por la eliminación de su diseño de mundo abierto y una inteligencia artificial inferior, en cambio ofreciendo modos multijugador adicionales mediante el servicio Xbox Live, así como un editor de mapas integrado.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/VinceIP/fci-recomp/releases/download/v0.2.4/fci-recomp-0.2.4.zip",
      size: "92.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Far%20Cry%20Instincts%20(USA).png",
      alt: "Far Cry Instincts gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/far-cry-instincts.svg",
    alt: "Far Cry Instincts (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Far Cry Instincts: static recompilation by VinceIP for Windows. Bring your own copy of the game.",
  notesEs: "Far Cry Instincts: recompilación estática de VinceIP para Windows. Aporta tu propia copia del juego.",
};
