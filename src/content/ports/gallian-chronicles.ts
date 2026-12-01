import type { Port } from "@/lib/ports/schema";

export const gallianChronicles: Port = {
  schema: "port",
  id: "gallian-chronicles",
  title: "Valkyria Chronicles II (Gallian Chronicles)",
  game: "Valkyria Chronicles II",
  developers: ["Amritadyne"],
  publisher: "Sega",
  originalYear: 2010,
  portType: "recompilation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/amritadyne/gallian-chronicles"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation Portable"],
  summary:
    "Valkyria Chronicles II is a 2010 tactical role-playing game developed by Sega for the PlayStation Portable. It continues the Gallian war story with squad-based battles and the BLiTZ combat system.",
  summaryEs:
    "Valkyria Chronicles II es un juego de rol táctico de 2010 desarrollado por Sega para PlayStation Portable. Continúa la historia de la guerra de Gallia con combates por escuadrones y el sistema BLiTZ.",
  notes:
    "Native Windows ports of Valkyria Chronicles II and III from the PSP versions, built with PSPRecomp and PortableKit. The launcher sets up both games from your own disc images. Latest release: v0.9.5b.",
  notesEs:
    "Ports nativos para Windows de Valkyria Chronicles II y III desde las versiones de PSP, hechos con PSPRecomp y PortableKit. El launcher prepara ambos juegos desde tus propias imágenes de disco. Última release: v0.9.5b.",
  cover: {
    src: "https://openportsgames.com/covers/generated/valkyria-chronicles-ii.svg",
    alt: "Valkyria Chronicles II (generated cover)",
    credit: "OpenPortsGames",
  },
};
