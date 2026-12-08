import type { Port } from "@/lib/ports/schema";

export const motorstormArcticEdgePs2StaticRecompilation: Port = {
  schema: "port",
  id: "motorstorm-arctic-edge-ps2-static-recompilation",
  title: "MotorStorm: Arctic Edge (PS2 Static Recompilation)",
  game: "MotorStorm: Arctic Edge",
  developers: ["KushagraSingh78"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2009,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.6.0HF", date: "2026-12-03" },
  sources: ["https://github.com/KushagraSingh78/MotorStormAEPS2Recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 2"],
  summary:
    "MotorStorm: Arctic Edge is a 2009 racing video game published by Sony Computer Entertainment for PlayStation 2.",
  summaryEs: "MotorStorm: Arctic Edge es un videojuego de carreras de 2009 publicado por Sony Computer Entertainment para PlayStation 2.",
  notes: "Fan-made recompilation of MotorStorm: Arctic Edge. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de MotorStorm: Arctic Edge. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/motorstorm-arctic-edge.svg",
    alt: "MotorStorm: Arctic Edge (generated cover)",
    credit: "OpenPortsGames",
  },
};
