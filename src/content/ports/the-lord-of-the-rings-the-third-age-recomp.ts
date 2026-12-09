import type { Port } from "@/lib/ports/schema";

export const theLordOfTheRingsTheThirdAgeRecomp: Port = {
  schema: "port",
  id: "the-lord-of-the-rings-the-third-age-recomp",
  title: "The Lord of the Rings: The Third Age (Recomp)",
  game: "The Lord of the Rings: The Third Age",
  developers: ["TheBozos"],
  publisher: "EA Games",
  originalYear: 2004,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.10", date: "2026-12-05" },
  sources: ["https://github.com/TheBozos/TLOTR_TTA_Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox"],
  summary:
    "The Lord of the Rings: The Third Age is a 2004 role-playing video game published by EA Games for Xbox.",
  summaryEs: "The Lord of the Rings: The Third Age es un videojuego de rol de 2004 publicado por EA Games para Xbox.",
  notes: "Fan-made recompilation of The Lord of the Rings: The Third Age. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de The Lord of the Rings: The Third Age. Requiere tu propia copia del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/95/Thirdagebox.jpg",
    alt: "The Lord of the Rings: The Third Age (box art)",
    credit: "Wikipedia",
  },
};
