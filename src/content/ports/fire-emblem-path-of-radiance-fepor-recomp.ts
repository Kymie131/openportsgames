import type { Port } from "@/lib/ports/schema";

export const fireEmblemPathOfRadianceFeporRecomp: Port = {
  schema: "port",
  id: "fire-emblem-path-of-radiance-fepor-recomp",
  title: "Fire Emblem: Path of Radiance (fepor-recomp)",
  game: "Fire Emblem: Path of Radiance",
  developers: ["haegemonia76"],
  publisher: "Nintendo",
  originalYear: 2005,
  portType: "recompilation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3.2", date: "2026-12-06" },
  sources: ["https://github.com/haegemonia76/fepor-recomp"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["GameCube"],
  summary:
    "Fire Emblem: Path of Radiance is a 2005 strategy video game published by Nintendo for GameCube.",
  summaryEs: "Fire Emblem: Path of Radiance es un videojuego de estrategia de 2005 publicado por Nintendo para GameCube.",
  notes: "Fan-made recompilation of Fire Emblem: Path of Radiance. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Fire Emblem: Path of Radiance. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/fire-emblem-path-of-radiance.svg",
    alt: "Fire Emblem: Path of Radiance (generated cover)",
    credit: "OpenPortsGames",
  },
};
