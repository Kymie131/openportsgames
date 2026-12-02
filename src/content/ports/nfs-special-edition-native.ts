import type { Port } from "@/lib/ports/schema";

export const nfsSpecialEditionNative: Port = {
  schema: "port",
  id: "nfs-special-edition-native",
  title: "The Need for Speed: Special Edition (Native)",
  game: "The Need for Speed: Special Edition",
  developers: ["Buyukcaglar"],
  publisher: "Electronic Arts",
  originalYear: 1996,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "macos", "ps3", "psvita"],
  status: "beta",
  release: { version: "1.6.0", date: "2026-12-02" },
  sources: ["https://github.com/Buyukcaglar/NFSSE"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-02",
  originalSystems: ["MS-DOS"],
  summary:
    "The Need for Speed: Special Edition is a 1996 racing game developed by EA Canada and published by Electronic Arts. It adds new tracks and cars to the original Need for Speed.",
  summaryEs:
    "The Need for Speed: Special Edition es un juego de carreras de 1996 desarrollado por EA Canada y publicado por Electronic Arts. Añade circuitos y coches al Need for Speed original.",
  notes:
    "Native ports for Windows, macOS, PS3 and PS Vita from static recompilation. Requires your own game files.",
  notesEs:
    "Ports nativos para Windows, macOS, PS3 y PS Vita mediante recompilación estática. Requiere tus propios archivos del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/the-need-for-speed-special-edition.svg",
    alt: "The Need for Speed: Special Edition (generated cover)",
    credit: "OpenPortsGames",
  },
};
