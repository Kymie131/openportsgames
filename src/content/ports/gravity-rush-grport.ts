import type { Port } from "@/lib/ports/schema";

export const gravityRushGrport: Port = {
  schema: "port",
  id: "gravity-rush-grport",
  title: "Gravity Rush (GRport)",
  game: "Gravity Rush",
  developers: ["qnfn"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 2015,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "ps4", "linux"],
  status: "beta",
  release: { version: "0.5.3", date: "2026-11-20" },
  sources: ["https://github.com/qnfn/GRport"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 4"],
  summary:
    "Gravity Rush is a 2015 action-adventure video game published by Sony Interactive Entertainment for PlayStation 4.",
  summaryEs: "Gravity Rush es un videojuego de acción y aventura de 2015 publicado por Sony Interactive Entertainment para PlayStation 4.",
  notes: "Fan-made source port of Gravity Rush. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: port del código fuente de Gravity Rush. Requiere tu propia copia del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/0e/GravityRushPSVitaCover.png",
    alt: "Gravity Rush (box art)",
    credit: "Wikipedia",
  },
};
