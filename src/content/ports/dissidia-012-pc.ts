import type { Port } from "@/lib/ports/schema";

export const dissidia012Pc: Port = {
  schema: "port",
  id: "dissidia-012-pc",
  title: "Dissidia 012 Final Fantasy (PC)",
  game: "Dissidia 012 Final Fantasy",
  developers: ["VCKing101"],
  publisher: "Square Enix",
  originalYear: 2011,
  portType: "reimplementation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.10.0", date: "2026-12-08" },
  sources: ["https://github.com/VCKing101/Dissidia012-pc"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation Portable"],
  summary:
    "Dissidia 012 Final Fantasy is a 2011 fighting game developed and published by Square Enix for the PlayStation Portable. It is a prequel to Dissidia Final Fantasy with a large roster of Final Fantasy characters.",
  summaryEs:
    "Dissidia 012 Final Fantasy es un juego de lucha de 2011 desarrollado y publicado por Square Enix para PlayStation Portable. Es una precuela de Dissidia Final Fantasy con un gran plantel de personajes de Final Fantasy.",
  notes: "Native Windows remaster built in C++. Requires your own copy of the game.",
  notesEs: "Remaster nativo para Windows construido en C++. Requiere tu propia copia del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/64/Dissidia_Duodecim_012_Final_Fantasy.png",
    alt: "Dissidia 012 Final Fantasy (box art)",
    credit: "Wikipedia",
  },
};
