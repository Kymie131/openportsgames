import type { Port } from "@/lib/ports/schema";

export const safehouseSlyCooper: Port = {
  schema: "port",
  id: "safehouse-sly-cooper",
  title: "Sly Cooper (SafeHouse)",
  game: "Sly Cooper and the Thievius Raccoonus",
  developers: ["FridiNaTor1"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2002,
  portType: "reimplementation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos", "android", "switch"],
  status: "beta",
  release: { version: "0.4.165", date: "2026-11-29" },
  sources: ["https://github.com/FridiNaTor1/SafeHouse"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 2"],
  summary:
    "Sly Cooper and the Thievius Raccoonus is a 2002 platformer developed by Sucker Punch and published by Sony Computer Entertainment for PlayStation 2. Sly Cooper steals back his family's Thievius Raccoonus from the Fiendish Five.",
  summaryEs:
    "Sly Cooper and the Thievius Raccoonus es un plataformas de 2002 desarrollado por Sucker Punch y publicado por Sony Computer Entertainment para PlayStation 2. Sly Cooper recupera el Thievius Raccoonus de su familia de los Fiendish Five.",
  notes:
    "SafeHouse is a launcher and native port project for the Sly Cooper games. It runs on Windows, Linux, macOS, Android and Switch from your own game files.",
  notesEs:
    "SafeHouse es un launcher y proyecto de ports nativos de los juegos de Sly Cooper. Funciona en Windows, Linux, macOS, Android y Switch desde tus propios archivos del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/sly-cooper-and-the-thievius-raccoonus.svg",
    alt: "Sly Cooper and the Thievius Raccoonus (generated cover)",
    credit: "OpenPortsGames",
  },
};
