import type { Port } from "@/lib/ports/schema";

export const superMarioLand2Recomp: Port = {
  schema: "port",
  id: "super-mario-land-2-recomp",
  title: "Super Mario Land 2: 6 Golden Coins (Recomp)",
  game: "Super Mario Land 2: 6 Golden Coins",
  developers: ["mstan"],
  publisher: "Nintendo",
  originalYear: 1992,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-10-19" },
  sources: ["https://github.com/mstan/SuperMarioLand2Recomp"],
  license: { spdx: "NOASSERTION", note: "no license file in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["Game Boy"],
  summary: "Super Mario Land 2: 6 Golden Coins is a 1992 platform game developed and published by Nintendo for the Game Boy. It is the sequel to Super Mario Land. In Super Mario Land 2, the player assumes the role of the protagonist Mario, whose main objective is to reclaim his personal island, Mario Land, from the clutches of his greedy rival Wario. The gameplay builds and expands on that of its precursor with innovations carried over from Super Mario World and Super Mario Bros. 3.",
  summaryEs: "Super Mario Land 2: 6 Golden Coins es un videojuego desarrollado por Nintendo para la videoconsola portátil Game Boy en 1992. Creado por Gunpei Yokoi, supone la continuación de la saga de plataformas Super Mario Land para esa consola y es uno de los juegos más largos de Game Boy, con 2MB.",
  downloads: [
    {
      label: "Android",
      url: "https://github.com/mstan/SuperMarioLand2Recomp/releases/download/v0.2.0/SuperMarioLand2Recomp-android-arm64-v0.2.0.apk",
      size: "57.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/mstan/SuperMarioLand2Recomp/HEAD/docs/screenshots/dx-native.png",
      alt: "Super Mario Land 2: 6 Golden Coins port screenshot",
      credit: "mstan/SuperMarioLand2Recomp",
    },
    {
      src: "https://raw.githubusercontent.com/mstan/SuperMarioLand2Recomp/HEAD/docs/screenshots/faithful-32x9.png",
      alt: "Super Mario Land 2: 6 Golden Coins port screenshot",
      credit: "mstan/SuperMarioLand2Recomp",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/super-mario-land-2-6-golden-coins.svg",
    alt: "Super Mario Land 2: 6 Golden Coins (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Static recompilation of Super Mario Land 2: 6 Golden Coins (Game Boy) with adaptive widescreen and DX mods, including an Android ARM64 build.",
  notesEs: "Recompilación estática de Super Mario Land 2: 6 Golden Coins (Game Boy) con pantalla ancha adaptativa y mods DX, incluida una build ARM64 para Android.",
};
