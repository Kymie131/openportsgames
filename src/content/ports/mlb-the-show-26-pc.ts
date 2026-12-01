import type { Port } from "@/lib/ports/schema";

export const mlbTheShow26Pc: Port = {
  schema: "port",
  id: "mlb-the-show-26-pc",
  title: "MLB The Show 26 (PC)",
  game: "MLB The Show 26",
  developers: ["sam110411"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 2026,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.1", date: "2026-11-24" },
  sources: ["https://github.com/sam110411/fastball"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo Switch"],
  summary:
    "MLB The Show 26 is a 2026 baseball game developed by San Diego Studio and published by Sony Interactive Entertainment. It continues the long-running MLB simulation series.",
  summaryEs:
    "MLB The Show 26 es un juego de béisbol de 2026 desarrollado por San Diego Studio y publicado por Sony Interactive Entertainment. Continúa la longeva serie de simulación de MLB.",
  notes: "Native Windows port of the Switch version. Requires your own copy of the game.",
  notesEs: "Port nativo para Windows de la versión de Switch. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/mlb-the-show-26.svg",
    alt: "MLB The Show 26 (generated cover)",
    credit: "OpenPortsGames",
  },
};
