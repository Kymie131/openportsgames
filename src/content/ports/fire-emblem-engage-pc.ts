import type { Port } from "@/lib/ports/schema";

export const fireEmblemEngagePc: Port = {
  schema: "port",
  id: "fire-emblem-engage-pc",
  title: "Fire Emblem Engage (PC)",
  game: "Fire Emblem Engage",
  developers: ["imalti0r"],
  publisher: "Nintendo",
  originalYear: 2023,
  portType: "recompilation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.1.0-alpha.16", date: "2026-11-18" },
  sources: ["https://github.com/imalti0r/engage-pc-recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Fire Emblem Engage is a 2023 tactical role-playing game developed by Intelligent Systems and published by Nintendo for the Nintendo Switch. It follows Alear in a war against the Fell Dragon.",
  summaryEs:
    "Fire Emblem Engage es un juego de rol táctico de 2023 desarrollado por Intelligent Systems y publicado por Nintendo para Nintendo Switch. Sigue a Alear en una guerra contra el Dragón Caído.",
  notes:
    "Native Windows recompilation of Fire Emblem Engage 2.0.0 built on TotK Recomp, with DLSS, 4K and a Chinese UI option. Early alpha; requires your own copy.",
  notesEs:
    "Recompilación nativa para Windows de Fire Emblem Engage 2.0.0 basada en TotK Recomp, con DLSS, 4K y opción de interfaz en chino. Alfa temprana; requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/fire-emblem-engage.svg",
    alt: "Fire Emblem Engage (generated cover)",
    credit: "OpenPortsGames",
  },
};
