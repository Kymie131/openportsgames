import type { Port } from "@/lib/ports/schema";

export const nhl24Pc: Port = {
  schema: "port",
  id: "nhl-24-pc",
  title: "NHL 24 (PC)",
  game: "NHL 24",
  developers: ["HajDEO"],
  publisher: "EA Sports",
  originalYear: 2023,
  portType: "reimplementation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.9.5", date: "2026-11-25" },
  sources: ["https://github.com/HajDEO/nhl24pc"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 4"],
  summary:
    "NHL 24 is a 2023 ice hockey game developed by EA Vancouver and published by EA Sports. It features NHL teams, players and online modes.",
  summaryEs:
    "NHL 24 es un juego de hockey sobre hielo de 2023 desarrollado por EA Vancouver y publicado por EA Sports. Incluye equipos y jugadores de la NHL y modos online.",
  notes: "Play NHL 24 on PC with this native port. Requires your own copy of the game.",
  notesEs: "Juega NHL 24 en PC con este port nativo. Requiere tu propia copia del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/63/NHL_24_cover_art.jpg",
    alt: "NHL 24 (box art)",
    credit: "Wikipedia",
  },
};
