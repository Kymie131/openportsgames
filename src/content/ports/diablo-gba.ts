import type { Port } from "@/lib/ports/schema";

export const diabloGba: Port = {
  schema: "port",
  id: "diablo-gba",
  title: "Diablo (GBA)",
  game: "Diablo",
  developers: ["Bangoo"],
  publisher: "Blizzard Entertainment",
  originalYear: 1996,
  portType: "reimplementation",
  genre: "rpg",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "beta",
  release: { version: "0.9.7.7", date: "2026-11-24" },
  sources: ["https://github.com/bangooh/diablo-gba"],
  license: { spdx: "NOASSERTION", note: "source-available, custom license" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Microsoft Windows"],
  summary:
    "Diablo is a 1996 action role-playing game developed by Blizzard North and published by Blizzard Entertainment. Players descend into the cathedral of Tristram to fight demons, complete quests and gather loot.",
  summaryEs:
    "Diablo es un juego de rol de acción de 1996 desarrollado por Blizzard North y publicado por Blizzard Entertainment. Los jugadores descienden a la catedral de Tristram para combatir demonios, completar misiones y conseguir equipo.",
  notes:
    "Fan-made C engine for GBA built with reference to Devilution and DevilutionX. It requires a legally obtained DIABDAT.MPQ to generate assets; the source package ships code and tools, not Blizzard's artwork, audio or ROMs.",
  notesEs:
    "Motor en C hecho por fans para GBA, basado en Devilution y DevilutionX. Necesita un DIABDAT.MPQ obtenido legalmente para generar los recursos; el paquete incluye código y herramientas, no los gráficos, el audio ni las ROM de Blizzard.",
  cover: {
    src: "https://openportsgames.com/covers/generated/diablo.svg",
    alt: "Diablo (generated cover)",
    credit: "OpenPortsGames",
  },
};
