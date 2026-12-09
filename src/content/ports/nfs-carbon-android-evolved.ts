import type { Port } from "@/lib/ports/schema";

export const nfsCarbonAndroidEvolved: Port = {
  schema: "port",
  id: "nfs-carbon-android-evolved",
  title: "Need for Speed: Carbon (Android Evolved)",
  game: "Need for Speed: Carbon",
  developers: ["codepdbh"],
  publisher: "Electronic Arts",
  originalYear: 2006,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.1.13", date: "2026-11-20" },
  sources: ["https://github.com/codepdbh/nfscarbonpc-androidevolved"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Microsoft Windows"],
  summary:
    "Need for Speed: Carbon is a 2006 racing game developed by EA Black Box and published by Electronic Arts. It adds canyon duels and crew-based racing to the Underground series.",
  summaryEs:
    "Need for Speed: Carbon es un juego de carreras de 2006 desarrollado por EA Black Box y publicado por Electronic Arts. Añade duelos en cañón y carreras por equipos a la serie Underground.",
  notes:
    "Static recompilation of the PC version for Android, with the NFSCO online mod. Requires your own copy.",
  notesEs:
    "Recompilación estática de la versión de PC para Android, con el mod online NFSCO. Requiere tu propia copia.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a4/Need_for_Speed_Carbon_Game_Cover.jpg",
    alt: "Need for Speed: Carbon (box art)",
    credit: "Wikipedia",
  },
};
