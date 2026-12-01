import type { Port } from "@/lib/ports/schema";

export const saintSeiyaTheHadesRecomp: Port = {
  schema: "port",
  id: "saint-seiya-the-hades-recomp",
  title: "Saint Seiya: The Hades (Recomp)",
  game: "Saint Seiya: The Hades",
  developers: ["matpdev"],
  publisher: "Bandai",
  originalYear: 2005,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["linux"],
  status: "beta",
  release: { version: "0.2.12", date: "2026-11-26" },
  sources: ["https://github.com/matpdev/SaintSeiyaRecomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 2"],
  summary:
    "Saint Seiya: The Hades is a 2005 fighting game developed by Dimps and published by Bandai for PlayStation 2. It adapts the Hades arc of Saint Seiya.",
  summaryEs:
    "Saint Seiya: The Hades es un juego de lucha de 2005 desarrollado por Dimps y publicado por Bandai para PlayStation 2. Adapta el arco de Hades de Saint Seiya.",
  notes: "Native Linux recompilation with Vulkan, 16:9 and 60 Hz. Requires your own disc.",
  notesEs: "Recompilación nativa para Linux con Vulkan, 16:9 y 60 Hz. Requiere tu propio disco.",
  cover: {
    src: "https://openportsgames.com/covers/generated/saint-seiya-the-hades.svg",
    alt: "Saint Seiya: The Hades (generated cover)",
    credit: "OpenPortsGames",
  },
};
