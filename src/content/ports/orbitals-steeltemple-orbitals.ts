import type { Port } from "@/lib/ports/schema";

export const orbitalsSteeltempleOrbitals: Port = {
  schema: "port",
  id: "orbitals-steeltemple-orbitals",
  title: "Orbitals (SteelTemple Orbitals)",
  game: "Orbitals",
  developers: ["STS78721"],
  publisher: "Nintendo",
  originalYear: 2025,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3.0", date: "2026-12-08" },
  sources: ["https://github.com/STS78721/ORBIT"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Switch 2"],
  summary:
    "Orbitals is a 2025 action-adventure video game published by Nintendo for Nintendo Switch 2.",
  summaryEs: "Orbitals es un videojuego de acción y aventura de 2025 publicado por Nintendo para Nintendo Switch 2.",
  notes: "Fan-made recompilation of Orbitals. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Orbitals. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/orbitals.svg",
    alt: "Orbitals (generated cover)",
    credit: "OpenPortsGames",
  },
};
