import type { Port } from "@/lib/ports/schema";

export const luigiSMansion2HdLm2Recomp: Port = {
  schema: "port",
  id: "luigi-s-mansion-2-hd-lm2-recomp",
  title: "Luigi's Mansion 2 HD (LM2-Recomp)",
  game: "Luigi's Mansion 2 HD",
  developers: ["williamlavant7-dev"],
  publisher: "Nintendo",
  originalYear: 2013,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.5", date: "2026-12-06" },
  sources: ["https://github.com/williamlavant7-dev/LM2-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Luigi's Mansion 2 HD is a 2013 action-adventure video game published by Nintendo for Nintendo Switch.",
  summaryEs: "Luigi's Mansion 2 HD es un videojuego de acción y aventura de 2013 publicado por Nintendo para Nintendo Switch.",
  notes: "Fan-made recompilation of Luigi's Mansion 2 HD. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Luigi's Mansion 2 HD. Requiere tu propia copia del juego.",
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a4/Luigi%27s_Mansion_Dark_Moon_%28Boxart%29.png",
    alt: "Luigi's Mansion 2 HD (box art)",
    credit: "Wikipedia",
  },
};
