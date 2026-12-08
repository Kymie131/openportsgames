import type { Port } from "@/lib/ports/schema";

export const falloutBrotherhoodOfSteelPcPort: Port = {
  schema: "port",
  id: "fallout-brotherhood-of-steel-pc-port",
  title: "Fallout: Brotherhood of Steel (PC port)",
  game: "Fallout: Brotherhood of Steel",
  developers: ["Raizhald"],
  publisher: "Interplay Entertainment",
  originalYear: 2004,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.0", date: "2026-11-23" },
  sources: ["https://github.com/Raizhald/falloutbos-recomp-port"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox"],
  summary:
    "Fallout: Brotherhood of Steel is a 2004 action-adventure video game published by Interplay Entertainment for Xbox.",
  summaryEs: "Fallout: Brotherhood of Steel es un videojuego de acción y aventura de 2004 publicado por Interplay Entertainment para Xbox.",
  notes: "Fan-made recompilation of Fallout: Brotherhood of Steel. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Fallout: Brotherhood of Steel. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/fallout-brotherhood-of-steel.svg",
    alt: "Fallout: Brotherhood of Steel (generated cover)",
    credit: "OpenPortsGames",
  },
};
