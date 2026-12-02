import type { Port } from "@/lib/ports/schema";

export const diablo3EternalCollectionSwitchRecomp: Port = {
  schema: "port",
  id: "diablo-3-eternal-collection-switch-recomp",
  title: "Diablo III: Eternal Collection (Switch Recomp)",
  game: "Diablo III: Eternal Collection",
  developers: ["retrogameworld"],
  publisher: "Blizzard Entertainment",
  originalYear: 2018,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.3.17", date: "2026-12-02" },
  sources: ["https://github.com/retrogameworld/Diablo3Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-02",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Diablo III: Eternal Collection is the 2018 Switch release of Blizzard's action RPG, bundling Reaper of Souls and Rise of the Necromancer. Players fight demons and collect loot.",
  summaryEs:
    "Diablo III: Eternal Collection es la versión de 2018 para Switch del RPG de acción de Blizzard, que reúne Reaper of Souls y Rise of the Necromancer. Los jugadores luchan contra demonios y consiguen equipo.",
  notes: "Static recompilation of the Switch version for PC. Requires your own copy of the game.",
  notesEs:
    "Recompilación estática de la versión de Switch para PC. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/diablo-iii-eternal-collection.svg",
    alt: "Diablo III: Eternal Collection (generated cover)",
    credit: "OpenPortsGames",
  },
};
