import type { Port } from "@/lib/ports/schema";

export const turokEvolutionPc: Port = {
  schema: "port",
  id: "turok-evolution-pc",
  title: "Turok Evolution (PC)",
  game: "Turok: Evolution",
  developers: ["MarkPremier"],
  publisher: "Acclaim Entertainment",
  originalYear: 2002,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.7.50-beta", date: "2026-12-03" },
  sources: ["https://github.com/MarkPremier/EvolutionRecomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox"],
  summary:
    "Turok: Evolution is a 2002 first-person shooter developed by Acclaim Studios Austin and published by Acclaim Entertainment. It is a prequel in the Turok series.",
  summaryEs:
    "Turok: Evolution es un shooter en primera persona de 2002 desarrollado por Acclaim Studios Austin y publicado por Acclaim Entertainment. Es una precuela de la serie Turok.",
  notes: "PC port of the Xbox version. Requires your own copy of the game.",
  notesEs: "Port para PC de la versión de Xbox. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/turok-evolution.svg",
    alt: "Turok: Evolution (generated cover)",
    credit: "OpenPortsGames",
  },
};
