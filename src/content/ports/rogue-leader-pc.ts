import type { Port } from "@/lib/ports/schema";

export const rogueLeaderPc: Port = {
  schema: "port",
  id: "rogue-leader-pc",
  title: "Star Wars: Rogue Squadron II – Rogue Leader (PC)",
  game: "Star Wars: Rogue Squadron II – Rogue Leader",
  developers: ["gminustwo"],
  publisher: "LucasArts",
  originalYear: 2001,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.4.1", date: "2026-12-01" },
  sources: ["https://github.com/gminustwo/red_two"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["GameCube"],
  summary:
    "Star Wars: Rogue Squadron II – Rogue Leader is a 2001 action game developed by Factor 5 and published by LucasArts for the GameCube. It recreates famous Star Wars space battles.",
  summaryEs:
    "Star Wars: Rogue Squadron II – Rogue Leader es un juego de acción de 2001 desarrollado por Factor 5 y publicado por LucasArts para GameCube. Recrea famosas batallas espaciales de Star Wars.",
  notes:
    "Red Two is a native Windows port with widescreen and RetroAchievements support. Requires your own copy.",
  notesEs:
    "Red Two es un port nativo para Windows con pantalla ancha y soporte de RetroAchievements. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/star-wars-rogue-squadron-ii-rogue-leader.svg",
    alt: "Star Wars: Rogue Squadron II – Rogue Leader (generated cover)",
    credit: "OpenPortsGames",
  },
};
