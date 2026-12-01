import type { Port } from "@/lib/ports/schema";

export const burnoutDominatorRecomp: Port = {
  schema: "port",
  id: "burnout-dominator-recomp",
  title: "Burnout Dominator (Recomp)",
  game: "Burnout Dominator",
  developers: ["literalynn"],
  publisher: "Electronic Arts",
  originalYear: 2007,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.6.1", date: "2026-11-19" },
  sources: ["https://github.com/literalynn/BurnoutDominatorReversed"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 2"],
  summary:
    "Burnout Dominator is a 2007 racing game developed by EA UK and published by Electronic Arts. It focuses on aggressive driving and boost mechanics.",
  summaryEs:
    "Burnout Dominator es un juego de carreras de 2007 desarrollado por EA UK y publicado por Electronic Arts. Se centra en la conducción agresiva y el boost.",
  notes: "Native PC recompilation of the PS2 game. Requires your own copy.",
  notesEs: "Recompilación nativa para PC del juego de PS2. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/burnout-dominator.svg",
    alt: "Burnout Dominator (generated cover)",
    credit: "OpenPortsGames",
  },
};
