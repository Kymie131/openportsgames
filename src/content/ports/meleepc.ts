import type { Port } from "@/lib/ports/schema";

export const Meleepc: Port = {
  schema: "port",
  id: "meleepc",
  title: "MeleePC",  game: "Super Smash Bros. Melee",
  developers: ["999sian"],  publisher: "Nintendo",  originalYear: 2001,
  portType: "decompilation",  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.4.2", date: "2026-10-21" },
  sources: ["https://github.com/999sian/melee-pc"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,  originalSystems: ["GameCube"],  summary: "Super Smash Bros. Melee is a 2001 crossover fighting game developed by HAL Laboratory and published by Nintendo for the GameCube. It brings Nintendo characters together in battles with shields, grabs and event matches.",  summaryEs: "Super Smash Bros. Melee es un juego de lucha crossover de 2001 desarrollado por HAL Laboratory y publicado por Nintendo para GameCube. Reúne a personajes de Nintendo en combates con escudos, agarres y eventos.",  downloads: [
    {
      label: "Linux x64",
      url: "https://github.com/999sian/melee-pc/releases/download/v0.4.2/melee-linux-x86_64.tar.gz",
      size: "20.9 MB",
    },
    {
      label: "Linux arm64",
      url: "https://github.com/999sian/melee-pc/releases/download/v0.4.2/melee-linux-aarch64.tar.gz",
      size: "20.3 MB",
    },
    {
      label: "Linux arm64",
      url: "https://github.com/999sian/melee-pc/releases/download/v0.4.2/Melee-aarch64.AppImage",
      size: "19.0 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/999sian/melee-pc/releases/download/v0.4.2/Melee-macOS-arm64.zip",
      size: "12.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/999sian/melee-pc/HEAD/docs/screenshots/gameplay-4p.png",
      alt: "Super Smash Bros. Melee port screenshot",
      credit: "999sian/melee-pc",
    },
    {
      src: "https://raw.githubusercontent.com/999sian/melee-pc/HEAD/docs/screenshots/gameplay-onett.png",
      alt: "Super Smash Bros. Melee port screenshot",
      credit: "999sian/melee-pc",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/75/Super_Smash_Bros_Melee_box_art.png",
    alt: "Super Smash Bros. Melee (box art)",
    credit: "Wikipedia",
  },
  notes:
    "Native PC port of Super Smash Bros. Melee (NTSC-U 1.02), built from doldecomp/melee on aurora. No game data; bring your own disc.",
  notesEs:
    "Port para PC nativo de Super Smash Bros. Melee (NTSC-U 1.02), hecho desde doldecomp/melee sobre aurora. Sin datos del juego: aporta tu propio disco.",
};
