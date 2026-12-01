import type { Port } from "@/lib/ports/schema";

export const soulcalibur3Recomp: Port = {
  schema: "port",
  id: "soulcalibur-3-recomp",
  title: "Soulcalibur III (Recomp)",
  game: "Soulcalibur III",
  developers: ["TheBozos"],
  publisher: "Namco",
  originalYear: 2005,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-11-30" },
  sources: ["https://github.com/TheBozos/SoulCaliburIII_Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 2"],
  summary:
    "Soulcalibur III is a 2005 fighting game developed by Project Soul and published by Namco for PlayStation 2. It adds character creation and new fighters.",
  summaryEs:
    "Soulcalibur III es un juego de lucha de 2005 desarrollado por Project Soul y publicado por Namco para PlayStation 2. Añade creación de personajes y nuevos luchadores.",
  notes: "Static recompilation of the US PS2 version with PS2Recomp. Requires your own disc.",
  notesEs:
    "Recompilación estática de la versión estadounidense de PS2 con PS2Recomp. Requiere tu propio disco.",
  cover: {
    src: "https://openportsgames.com/covers/generated/soulcalibur-iii.svg",
    alt: "Soulcalibur III (generated cover)",
    credit: "OpenPortsGames",
  },
};
