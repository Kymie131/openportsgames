import type { Port } from "@/lib/ports/schema";

export const yakuzaKenzanYakuzaKenzanRecomp: Port = {
  schema: "port",
  id: "yakuza-kenzan-yakuza-kenzan-recomp",
  title: "Yakuza Kenzan (Yakuza Kenzan Recomp)",
  game: "Yakuza Kenzan",
  developers: ["IvanBarbosaFilho"],
  publisher: "Sega",
  originalYear: 2008,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "1.2.1", date: "2026-12-09" },
  sources: ["https://github.com/IvanBarbosaFilho/Yakuza-Kenzan-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 3"],
  summary:
    "Yakuza Kenzan is a 2008 action-adventure video game published by Sega for PlayStation 3.",
  summaryEs: "Yakuza Kenzan es un videojuego de acción y aventura de 2008 publicado por Sega para PlayStation 3.",
  notes: "Fan-made recompilation of Yakuza Kenzan. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Yakuza Kenzan. Requiere tu propia copia del juego.",
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/12/Ryu_ga_Gotoku_Kenzan%21_cover.png",
    alt: "Yakuza Kenzan (box art)",
    credit: "Wikipedia",
  },
};
