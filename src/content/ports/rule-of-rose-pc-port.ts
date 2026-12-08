import type { Port } from "@/lib/ports/schema";

export const ruleOfRosePcPort: Port = {
  schema: "port",
  id: "rule-of-rose-pc-port",
  title: "Rule of Rose (PC Port)",
  game: "Rule of Rose",
  developers: ["ptfpinho23"],
  publisher: "Atlus",
  originalYear: 2006,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.5", date: "2026-11-28" },
  sources: ["https://github.com/ptfpinho23/rule-of-rose-recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 2"],
  summary:
    "Rule of Rose is a 2006 action-adventure video game published by Atlus for PlayStation 2.",
  summaryEs: "Rule of Rose es un videojuego de acción y aventura de 2006 publicado por Atlus para PlayStation 2.",
  notes: "Fan-made recompilation of Rule of Rose. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Rule of Rose. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/rule-of-rose.svg",
    alt: "Rule of Rose (generated cover)",
    credit: "OpenPortsGames",
  },
};
