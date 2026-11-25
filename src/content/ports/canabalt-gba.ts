import type { Port } from "@/lib/ports/schema";

export const canabaltGba: Port = {
  schema: "port",
  id: "canabalt-gba",
  title: "Canabalt (GBA)",
  game: "Canabalt",
  developers: ["Andrew D'Angelo"],
  publisher: "Adam Atomic",
  originalYear: 2009,
  portType: "reimplementation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: null, date: null },
  sources: ["https://github.com/ardangelo/canabaltadv"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Web"],
  summary:
    "Canabalt is a 2009 endless runner created by Adam Saltsman. The player sprints across collapsing rooftops, jumping over gaps and obstacles as the speed steadily increases.",
  summaryEs:
    "Canabalt es un endless runner de 2009 creado por Adam Saltsman. El jugador corre por azoteas que se derrumban, saltando huecos y obstáculos mientras la velocidad aumenta.",
  notes:
    "GBA recreation of Canabalt built with devkitARM and libgba. It keeps the one-button jump, the procedurally assembled rooftops and the accelerating pace of the original.",
  notesEs:
    "Recreación para GBA de Canabalt hecha con devkitARM y libgba. Conserva el salto de un botón, las azoteas generadas de forma procedural y el ritmo acelerado del original.",
  cover: {
    src: "https://openportsgames.com/covers/generated/canabalt.svg",
    alt: "Canabalt (generated cover)",
    credit: "OpenPortsGames",
  },
};
