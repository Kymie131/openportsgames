import type { Port } from "@/lib/ports/schema";

export const superMarioSunshinePs5: Port = {
  schema: "port",
  id: "super-mario-sunshine-ps5",
  title: "Super Mario Sunshine (PS5)",
  game: "Super Mario Sunshine",
  developers: ["griches"],
  publisher: "Nintendo",
  originalYear: 2002,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ps5"],
  status: "beta",
  release: { version: "0.10.0", date: "2026-10-14" },
  sources: ["https://github.com/griches/PS5_Sunshine"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  downloads: [
    {
      label: "Ps5",
      url: "https://github.com/griches/PS5_Sunshine/releases/download/v0.10.0/Sunshine-PS5-v0.10.0.zip",
      size: "20.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Super%20Mario%20Sunshine%20(USA).png",
      alt: "Super Mario Sunshine gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/05/Super_Mario_Sunshine_Box_Art.png",
    alt: "Super Mario Sunshine (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Mario Sunshine is a 2002 platform game developed and published by Nintendo for the GameCube. It is the second 3D game in the Super Mario series, following Super Mario 64 (1996). The game was directed by Yoshiaki Koizumi and Kenta Usui, produced by series creators Shigeru Miyamoto and Takashi Tezuka, written by Makoto Wada, and scored by Koji Kondo and Shinobu Tanaka.",
  summaryEs: "Super Mario Sunshine es un videojuego de plataformas japonés de 2002 desarrollado y publicado por Nintendo para GameCube. Es el segundo juego en 3D de la serie Super Mario, después de Super Mario 64 (1996). El juego fue dirigido por Yoshiaki Koizumi y Kenta Usui, producido por los creadores de la serie Shigeru Miyamoto y Takashi Tezuka, escrito por Makoto Wada y musicalizado por Koji Kondo y Shinobu Tanaka.",
  notes: "Super Mario Sunshine (Nintendo, 2002) running on ps5 through static recompilation. Latest release: v0.10.0. You need your own copy of the game.",
  notesEs: "Super Mario Sunshine (Nintendo, 2002) en ps5 mediante recompilación estática. Última release: v0.10.0. Necesitas tu propia copia del juego.",
};
