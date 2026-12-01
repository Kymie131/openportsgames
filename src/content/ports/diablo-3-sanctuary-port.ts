import type { Port } from "@/lib/ports/schema";

export const diablo3SanctuaryPort: Port = {
  schema: "port",
  id: "diablo-3-sanctuary-port",
  title: "Diablo III: Reaper of Souls (SanctuaryPort)",
  game: "Diablo III: Reaper of Souls",
  developers: ["CaduGimenes"],
  publisher: "Blizzard Entertainment",
  originalYear: 2014,
  portType: "runtime-port",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "0.7.7", date: "2026-11-27" },
  sources: ["https://github.com/CaduGimenes/SanctuaryPort"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 4"],
  summary:
    "Diablo III: Reaper of Souls is a 2014 action role-playing game developed and published by Blizzard Entertainment. It adds the Crusader class and Act V to Diablo III.",
  summaryEs:
    "Diablo III: Reaper of Souls es un juego de rol de acción de 2014 desarrollado y publicado por Blizzard Entertainment. Añade la clase Cruzado y el Acto V a Diablo III.",
  notes:
    "Native PC port of the PS4 Ultimate Evil Edition with local co-op for four players. Requires your own copy of the game.",
  notesEs:
    "Port nativo para PC de la Ultimate Evil Edition de PS4 con cooperativo local para cuatro jugadores. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/diablo-iii-reaper-of-souls.svg",
    alt: "Diablo III: Reaper of Souls (generated cover)",
    credit: "OpenPortsGames",
  },
};
