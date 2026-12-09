import type { Port } from "@/lib/ports/schema";

export const harvestMoonAnimalParadePc: Port = {
  schema: "port",
  id: "harvest-moon-animal-parade-pc",
  title: "Harvest Moon: Animal Parade (PC)",
  game: "Harvest Moon: Animal Parade",
  developers: ["RodoLy"],
  publisher: "Natsume",
  originalYear: 2008,
  portType: "recompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos", "android"],
  status: "beta",
  release: { version: "0.2.7", date: "2026-11-30" },
  sources: ["https://github.com/RodoLy/HarvestMoonAnimalParadeRecomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Wii"],
  summary:
    "Harvest Moon: Animal Parade is a 2008 farming simulation developed by Marvelous and published by Natsume for the Wii. Players run a farm and raise a family in Castanet.",
  summaryEs:
    "Harvest Moon: Animal Parade es una simulación de granja de 2008 desarrollada por Marvelous y publicada por Natsume para Wii. Los jugadores gestionan una granja y forman una familia en Castanet.",
  notes:
    "Native PC port for Windows, Linux, macOS and Android with widescreen and frame interpolation. Requires your own copy.",
  notesEs:
    "Port nativo para PC en Windows, Linux, macOS y Android con pantalla ancha e interpolación de frames. Requiere tu propia copia.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/c/c8/Harvest_Moon_-_Animal_Parade_Coverart.png",
    alt: "Harvest Moon: Animal Parade (box art)",
    credit: "Wikipedia",
  },
};
