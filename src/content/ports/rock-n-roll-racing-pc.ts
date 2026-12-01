import type { Port } from "@/lib/ports/schema";

export const rockNRollRacingPc: Port = {
  schema: "port",
  id: "rock-n-roll-racing-pc",
  title: "Rock n' Roll Racing (PC)",
  game: "Rock n' Roll Racing",
  developers: ["Junior-Jones"],
  publisher: "Interplay Entertainment",
  originalYear: 1993,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.0", date: "2026-09-03" },
  sources: ["https://github.com/Junior-Jones/Rock-N-Roll-Racing-SNES-Static-Recomp"],
  license: { spdx: "Zlib" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Junior-Jones/Rock-N-Roll-Racing-SNES-Static-Recomp/releases/download/v1.0.0/Rock-N-Roll-Racing-SNES-Static-Recomp-1.0.0-Windows-x64.zip",
      size: "2.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Snaps/Rock%20N'%20Roll%20Racing%20(USA).png",
      alt: "Rock n' Roll Racing gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/ef/Rock_N%27_Roll_Racing_Cover.jpg",
    alt: "Rock n' Roll Racing (box art)",
    credit: "Wikipedia",
  },
  summary: "Rock n' Roll Racing is a vehicular combat-based racing video game developed by Silicon & Synapse and published by Interplay Productions for the Super Nintendo Entertainment System in 1993 and the Mega Drive/Genesis in 1994. The game prominently features a number of popular heavy metal and rock songs in its soundtrack, hence the game's title. After Silicon & Synapse rebranded into Blizzard Entertainment, a port to the Game Boy Advance was released in 2003.",
  summaryEs: "Rock N' Roll Racing es un videojuego de carreras con combate lanzado en 1993 para Mega Drive y para SNES. Fue publicado por Interplay y desarrollado por Silicon & Synapse. Se hizo un remake para GBA en 2003.",
  notes: "Rock n' Roll Racing (Interplay Entertainment, 1993) running on Windows through static recompilation. Latest release: v1.0.0. You need your own copy of the game.",
  notesEs: "Rock n' Roll Racing (Interplay Entertainment, 1993) en Windows mediante recompilación estática. Última release: v1.0.0. Necesitas tu propia copia del juego.",
};
