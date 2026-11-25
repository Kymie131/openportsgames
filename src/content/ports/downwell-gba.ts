import type { Port } from "@/lib/ports/schema";

export const downwellGba: Port = {
  schema: "port",
  id: "downwell-gba",
  title: "Downwell (GBA)",
  game: "Downwell",
  developers: ["Mitchell Philipp"],
  publisher: "Devolver Digital",
  originalYear: 2015,
  portType: "reimplementation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/MGPAlpha/DownwellGBA"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Microsoft Windows"],
  summary:
    "Downwell is a 2015 roguelike platformer created by Ojiro Fumoto and published by Devolver Digital. A boy descends a well with gunboots, shooting enemies and collecting upgrades.",
  summaryEs:
    "Downwell es un plataformas roguelike de 2015 creado por Ojiro Fumoto y publicado por Devolver Digital. Un chico desciende por un pozo con botas-arma, disparando enemigos y recogiendo mejoras.",
  notes:
    "GBA demake of Downwell. It rebuilds the vertical descent, gunboots combat and upgrade pickups with GBA sprites and controls, and keeps the run-based structure of the original.",
  notesEs:
    "Demake para GBA de Downwell. Reconstruye el descenso vertical, el combate con botas-arma y las mejoras con sprites y controles de GBA, y mantiene la estructura de partidas del original.",
  cover: {
    src: "https://openportsgames.com/covers/generated/downwell.svg",
    alt: "Downwell (generated cover)",
    credit: "OpenPortsGames",
  },
};
