import type { Port } from "@/lib/ports/schema";

export const spaceRescueSquadSnes: Port = {
  schema: "port",
  id: "space-rescue-squad-snes",
  title: "Space Rescue Squad (SNES)",
  game: "Space Rescue Squad",
  developers: ["undisbeliever"],
  publisher: "undisbeliever",
  originalYear: 2023,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  category: "homebrew",
  platforms: ["snes"],
  status: "beta",
  release: { version: "1.1", date: "2025-09-07" },
  sources: ["https://github.com/undisbeliever/space-rescue-squad"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  summary: "Space Rescue Squad (SNES) is a 2023 homebrew platform game for the Super Nintendo, developed by undisbeliever.",
  summaryEs: "Space Rescue Squad (SNES) es un juego de plataformas homebrew de 2023 para Super Nintendo, desarrollado por undisbeliever.",  downloads: [
    {
      label: "Snes",
      url: "https://github.com/undisbeliever/space-rescue-squad/releases/download/game-jam-v1.1/Space.Rescue.Squad.Demo.v1.1.zip",
      size: "59 KB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/undisbeliever/space-rescue-squad/HEAD/screenshot.jpeg",
      alt: "Space Rescue Squad port screenshot",
      credit: "undisbeliever/space-rescue-squad",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/space-rescue-squad.svg",
    alt: "Space Rescue Squad (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Space Rescue Squad (Homebrew, 2023) running on snes through source port. Latest release: game-jam-v1.1. You need your own copy of the game.",
  notesEs: "Space Rescue Squad (Homebrew, 2023) en snes mediante port de código. Última release: game-jam-v1.1. Necesitas tu propia copia del juego.",
};
