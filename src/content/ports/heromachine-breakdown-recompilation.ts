import type { Port } from "@/lib/ports/schema";

export const heromachineBreakdownRecompilation: Port = {
  schema: "port",
  id: "heromachine-breakdown-recompilation",
  title: "Breakdown",
  game: "Breakdown",
  developers: ["Heromachine"],
  publisher: "Unknown",
  originalYear: 2004,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.2", date: "2026-10-08" },
  sources: ["https://github.com/Heromachine/Breakdown-Recompilation"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  summary: "Breakdown may refer to:",
  summaryEs: "Breakdown puede referirse a:«Breakdown», sencillo de Mariah Carey y Stevie J. «Breakdown», sencillo de Grace Jones. «Breakdown», sencillo de Seether. Breakdown, película estadounidense de 1997, dirigida por Jonathan Mostow. Breakdown, videojuego para Xbox.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Heromachine/Breakdown-Recompilation/releases/download/v0.2.2/Breakdown-Recompilation-v0.2.2-windows-x64.zip",
      size: "136.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Breakdown%20(USA).png",
      alt: "Breakdown gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/breakdown.svg",
    alt: "Breakdown (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Breakdown: static recompilation by Heromachine for Windows. Bring your own copy of the game.",
  notesEs: "Breakdown: recompilación estática de Heromachine para Windows. Aporta tu propia copia del juego.",
};
