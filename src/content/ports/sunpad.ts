import type { Port } from "@/lib/ports/schema";

export const sunpad: Port = {
  schema: "port",
  id: "sunpad",
  title: "SunPad (Super Mario Sunshine iOS/macOS)",
  game: "Super Mario Sunshine",
  developers: ["chrissotraidis"],
  publisher: "Nintendo",
  originalYear: 2002,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ios","macos"],
  status: "beta",
  release: { version: "0.3.1", date: "2026-11-11" },
  sources: ["https://github.com/chrissotraidis/sunpad"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  related: ["super-mario-sunshine-pc","super-mario-sunshine-android"],
  downloads: [
    {
      label: "iOS",
      url: "https://github.com/chrissotraidis/sunpad/releases/download/v0.3.1/SunPad-v0.3.1-ios-unsigned.ipa",
      size: "12.3 MB",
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
  notes: "Super Mario Sunshine on iPhone, iPad, Apple Silicon Mac and Apple TV through static recompilation with native Metal rendering. Bring your own game. Latest release: v0.2.1.",
  notesEs: "Super Mario Sunshine en iPhone, iPad, Mac con Apple Silicon y Apple TV mediante recompilación estática con render nativo Metal. Aporta tu propio juego. Última release: v0.2.1.",
};
