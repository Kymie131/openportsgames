import type { Port } from "@/lib/ports/schema";

export const modnationRacersPc: Port = {
  schema: "port",
  id: "modnation-racers-pc",
  title: "ModNation Racers (PC)",
  game: "ModNation Racers",
  developers: ["quackmeansquack"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2010,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "2026.11.25", date: "2026-11-25" },
  sources: ["https://github.com/quackmeansquack/mnr-pc-public"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 3"],
  summary:
    "ModNation Racers is a 2010 kart racing game developed by United Front Games and published by Sony Computer Entertainment. It focuses on user-created tracks and characters.",
  summaryEs:
    "ModNation Racers es un juego de carreras de karts de 2010 desarrollado por United Front Games y publicado por Sony Computer Entertainment. Se centra en circuitos y personajes creados por usuarios.",
  notes: "Native Windows recompilation built from your own copy of the game.",
  notesEs: "Recompilación nativa para Windows creada desde tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/modnation-racers.svg",
    alt: "ModNation Racers (generated cover)",
    credit: "OpenPortsGames",
  },
};
