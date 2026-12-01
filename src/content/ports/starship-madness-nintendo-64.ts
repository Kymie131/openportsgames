import type { Port } from "@/lib/ports/schema";

export const starshipMadnessNintendo64: Port = {
  schema: "port",
  id: "starship-madness-nintendo-64",
  title: "Starship Madness (Nintendo 64)",
  game: "Starship Madness",
  developers: ["SpookyIluha"],
  publisher: "SpookyIluha",
  originalYear: 2015,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["n64"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/SpookyIluha/StarshipMadness64"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  summary: "Starship Madness (Nintendo 64) is a 2015 homebrew shooter game for the Nintendo 64, developed by SpookyIluha.",
  summaryEs: "Starship Madness (Nintendo 64) es un juego de disparos homebrew de 2015 para Nintendo 64, desarrollado por SpookyIluha.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/SpookyIluha/StarshipMadness64/HEAD/docs/screenshots/screenshot1.png",
      alt: "Starship Madness port screenshot",
      credit: "SpookyIluha/StarshipMadness64",
    },
    {
      src: "https://raw.githubusercontent.com/SpookyIluha/StarshipMadness64/HEAD/docs/screenshots/screenshot2.png",
      alt: "Starship Madness port screenshot",
      credit: "SpookyIluha/StarshipMadness64",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/starship-madness.svg",
    alt: "Starship Madness (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Starship Madness (Homebrew, 2015) running on n64 through source port. Latest release: release_006. You need your own copy of the game.",
  notesEs: "Starship Madness (Homebrew, 2015) en n64 mediante port de código. Última release: release_006. Necesitas tu propia copia del juego.",
};
