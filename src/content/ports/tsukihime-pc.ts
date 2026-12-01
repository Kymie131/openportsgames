import type { Port } from "@/lib/ports/schema";

export const tsukihimePc: Port = {
  schema: "port",
  id: "tsukihime-pc",
  title: "Tsukihime -A piece of blue glass moon- (PC)",
  game: "Tsukihime -A piece of blue glass moon-",
  developers: ["Broomstick-Girl-Magical-Amber"],
  publisher: "Type-Moon",
  originalYear: 2021,
  portType: "reimplementation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.2.6", date: "2026-12-01" },
  sources: ["https://github.com/Broomstick-Girl-Magical-Amber/tsukire-pc-port"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Tsukihime -A piece of blue glass moon- is a 2021 visual novel developed and published by Type-Moon. It is a remake of the 2000 visual novel Tsukihime.",
  summaryEs:
    "Tsukihime -A piece of blue glass moon- es una novela visual de 2021 desarrollada y publicada por Type-Moon. Es un remake de la novela visual Tsukihime de 2000.",
  notes: "Native Windows port of the Switch visual novel. Requires your own copy of the game.",
  notesEs:
    "Port nativo para Windows de la novela visual de Switch. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/tsukihime-a-piece-of-blue-glass-moon.svg",
    alt: "Tsukihime -A piece of blue glass moon- (generated cover)",
    credit: "OpenPortsGames",
  },
};
