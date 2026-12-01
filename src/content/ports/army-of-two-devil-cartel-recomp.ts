import type { Port } from "@/lib/ports/schema";

export const armyOfTwoDevilCartelRecomp: Port = {
  schema: "port",
  id: "army-of-two-devil-cartel-recomp",
  title: "Army of Two: The Devil's Cartel Recomp",
  game: "Army of Two: The Devil's Cartel",
  developers: ["BrewSparrow"],
  publisher: "Electronic Arts",
  originalYear: 2013,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.6", date: "2026-11-24" },
  sources: ["https://github.com/BrewSparrow/ArmyOfTwoTDC-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "Army of Two: The Devil's Cartel is a 2013 third-person shooter developed by Visceral Montreal and published by Electronic Arts. Two mercenaries fight a drug cartel in Mexico.",
  summaryEs:
    "Army of Two: The Devil's Cartel es un shooter en tercera persona de 2013 desarrollado por Visceral Montreal y publicado por Electronic Arts. Dos mercenarios combaten a un cártel en México.",
  notes:
    "Static recompilation of the Xbox 360 game for Windows. Requires your own copy of the game.",
  notesEs:
    "Recompilación estática del juego de Xbox 360 para Windows. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/army-of-two-the-devil-s-cartel.svg",
    alt: "Army of Two: The Devil's Cartel (generated cover)",
    credit: "OpenPortsGames",
  },
};
