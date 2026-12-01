import type { Port } from "@/lib/ports/schema";

export const guardianHeroesRecomp: Port = {
  schema: "port",
  id: "guardian-heroes-recomp",
  title: "Guardian Heroes (Recomp)",
  game: "Guardian Heroes",
  developers: ["rashevskyv"],
  publisher: "Sega",
  originalYear: 2011,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch", "linux"],
  status: "beta",
  release: { version: "0.118.8", date: "2026-11-26" },
  sources: ["https://github.com/rashevskyv/guardian-heroes-recomp-public"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "Guardian Heroes is a 2011 enhanced port of the 1996 Sega Saturn beat 'em up by Treasure. It adds online play and new content to the side-scrolling action game.",
  summaryEs:
    "Guardian Heroes es un port mejorado de 2011 del beat 'em up de Sega Saturn de 1996 creado por Treasure. Añade juego online y contenido nuevo al juego de acción lateral.",
  notes:
    "Static recompilation of the Xbox Live Arcade version for Nintendo Switch and Linux, built with ReXGlue. Requires your own XBLA package.",
  notesEs:
    "Recompilación estática de la versión de Xbox Live Arcade para Nintendo Switch y Linux, hecha con ReXGlue. Requiere tu propio paquete XBLA.",
  cover: {
    src: "https://openportsgames.com/covers/generated/guardian-heroes.svg",
    alt: "Guardian Heroes (generated cover)",
    credit: "OpenPortsGames",
  },
};
