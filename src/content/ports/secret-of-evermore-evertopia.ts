import type { Port } from "@/lib/ports/schema";

export const secretOfEvermoreEvertopia: Port = {
  schema: "port",
  id: "secret-of-evermore-evertopia",
  title: "Secret of Evermore (Evertopia)",
  game: "Secret of Evermore",
  developers: ["PoultryTumor"],
  publisher: "Square",
  originalYear: 1995,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.2.2", date: "2026-12-07" },
  sources: ["https://github.com/PoultryTumor/Evertopia"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Super Nintendo"],
  summary:
    "Secret of Evermore is a 1995 role-playing video game published by Square for Super Nintendo.",
  summaryEs: "Secret of Evermore es un videojuego de rol de 1995 publicado por Square para Super Nintendo.",
  notes: "Fan-made recompilation of Secret of Evermore. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Secret of Evermore. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/secret-of-evermore.svg",
    alt: "Secret of Evermore (generated cover)",
    credit: "OpenPortsGames",
  },
};
