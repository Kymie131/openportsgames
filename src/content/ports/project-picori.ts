import type { Port } from "@/lib/ports/schema";

export const projectPicori: Port = {
  schema: "port",
  id: "project-picori",
  title: "Project Picori (Minish Cap PC)",
  game: "The Legend of Zelda: The Minish Cap",
  developers: ["999sian"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos","android"],
  status: "alpha",
  release: { version: "0.9.6", date: "2026-10-20" },
  sources: ["https://github.com/999sian/tmc"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  related: ["minish-cap","zelda-tmc-3ds"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/999sian/tmc/releases/download/v0.9.6/tmc-multi-android-v0.9.6.apk",
      size: "102.5 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/999sian/tmc/releases/download/v0.9.6/tmc-multi-linux-x86_64-v0.9.6.tar.gz",
      size: "22.9 MB",
    },
    {
      label: "Linux arm64",
      url: "https://github.com/999sian/tmc/releases/download/v0.9.6/tmc-multi-linux-arm64-v0.9.6.tar.gz",
      size: "22.2 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/999sian/tmc/releases/download/v0.9.6/tmc-multi-windows-arm64-v0.9.6.tar.gz",
      size: "16.1 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/999sian/tmc/releases/download/v0.9.6/tmc-multi-macos-x86_64-v0.9.6.tar.gz",
      size: "4.3 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/999sian/tmc/releases/download/v0.9.6/tmc-multi-macos-arm64-v0.9.6.tar.gz",
      size: "4.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20The%20Minish%20Cap%20(USA).png",
      alt: "The Legend of Zelda: The Minish Cap gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/0a/TLOZ-_Minish_Cap_NA_Box_art.png",
    alt: "The Legend of Zelda: The Minish Cap (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: The Minish Cap is a 2004 action-adventure game developed by Capcom and Flagship and published by Nintendo for the Game Boy Advance. The twelfth entry in The Legend of Zelda series, The Minish Cap was released for the Game Boy Advance in Japan and Europe in 2004 and in North America and Australia the following year.",
  summaryEs: "The Legend of Zelda: The Minish Cap, conocido en Japón como Zelda no Densetsu: Fushigi no Bōshi , es el duodécimo videojuego de la saga The Legend of Zelda, desarrollado por Flagship bajo la supervisión de Nintendo. The Minish Cap es el primer título original de la saga para consola portátil tras la reedición de The Legend of Zelda: A Link to the Past junto con el primer Zelda multijugador, The Legend of Zelda: Four Swords. El juego llegó a Game Boy Advance en noviembre de 2004 en Japón y Europa, y a principios de 2005 en Estados Unidos y Australia.",
  notes: "Project Picori: native port of The Legend of Zelda: The Minish Cap (GBA, 2004) built on the game's decompilation, with SDL3, a vendored software PPU renderer and agbplay audio. Work in progress; release v0.9.5 ships Windows, Linux and macOS builds plus an Android APK. You need your own ROM.",
  notesEs: "Project Picori: port nativo de The Legend of Zelda: The Minish Cap (GBA, 2004) construido sobre la decompilación del juego, con SDL3, un renderizador PPU por software propio y audio agbplay. En desarrollo; la release v0.9.5 publica builds para Windows, Linux y macOS más un APK de Android. Necesitas tu propia ROM.",
};
