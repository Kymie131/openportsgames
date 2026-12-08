import type { Port } from "@/lib/ports/schema";

export const orbitalsOrbitalsPs5Port: Port = {
  schema: "port",
  id: "orbitals-orbitals-ps5-port",
  title: "Orbitals (Orbitals PS5-Port)",
  game: "Orbitals",
  developers: ["Cloudiny"],
  publisher: "Nintendo",
  originalYear: 2025,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ps5"],
  status: "beta",
  release: { version: "0.2.5-ps5", date: "2026-12-06" },
  sources: ["https://github.com/Cloudiny/orb-ps5-recomp"],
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
