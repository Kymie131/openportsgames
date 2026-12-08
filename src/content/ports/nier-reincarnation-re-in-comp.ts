import type { Port } from "@/lib/ports/schema";

export const nierReincarnationReInComp: Port = {
  schema: "port",
  id: "nier-reincarnation-re-in-comp",
  title: "NieR Reincarnation (re[in~comp)",
  game: "NieR Reincarnation",
  developers: ["veritr1x"],
  publisher: "Square Enix",
  originalYear: 2021,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.6.4", date: "2026-12-05" },
  sources: ["https://github.com/veritr1x/reincomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Mobile"],
  summary:
    "NieR Reincarnation is a 2021 role-playing video game published by Square Enix for Mobile.",
  summaryEs: "NieR Reincarnation es un videojuego de rol de 2021 publicado por Square Enix para Mobile.",
  notes: "Fan-made recompilation of NieR Reincarnation. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de NieR Reincarnation. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/nier-reincarnation.svg",
    alt: "NieR Reincarnation (generated cover)",
    credit: "OpenPortsGames",
  },
};
