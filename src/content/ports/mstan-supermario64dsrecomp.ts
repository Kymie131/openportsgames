import type { Port } from "@/lib/ports/schema";

export const mstanSupermario64dsrecomp: Port = {
  schema: "port",
  id: "mstan-supermario64dsrecomp",
  title: "Super Mario 64 DS",
  game: "Super Mario 64 DS",
  developers: ["mstan"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.0.3", date: "2026-08-15" },
  sources: ["https://github.com/mstan/supermario64dsrecomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo DS"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/mstan/supermario64dsrecomp/releases/download/v0.0.3/SuperMario64DSRecomp-windows-x64-v0.0.3.zip",
      size: "37.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Super%20Mario%2064%20DS%20(USA).png",
      alt: "Super Mario 64 DS gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/12/Super_Mario_64_DS_Coverart.png",
    alt: "Super Mario 64 DS (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Mario 64 DS is a 2004 platform video game developed and published by Nintendo for the Nintendo DS. It is an enhanced remake of Super Mario 64, released in 1996 for the Nintendo 64. As with the original, the game's plot centers on rescuing Princess Peach from Bowser. Players start the game with Yoshi as the playable character and gain access to Mario, Luigi, and Wario as the story progresses.",
  summaryEs: "Super Mario 64 DS es una nueva versión mejorada del videojuego de plataformas de 1996 Super Mario 64, desarrollado y publicado por Nintendo para la consola portátil Nintendo DS. Al igual que en el original, la trama gira en torno al rescate de la princesa Peach de las garras de Bowser. Los jugadores comienzan con Yoshi como personaje controlable y, a medida que avanza la historia, desbloquean a Mario, Luigi y Wario.",
  notes: "Super Mario 64 DS: static recompilation by mstan for Windows. Bring your own copy of the game.",
  notesEs: "Super Mario 64 DS: recompilación estática de mstan para Windows. Aporta tu propia copia del juego.",
};
