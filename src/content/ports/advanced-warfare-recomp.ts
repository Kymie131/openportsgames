import type { Port } from "@/lib/ports/schema";

export const advancedWarfareRecomp: Port = {
  schema: "port",
  id: "advanced-warfare-recomp",
  title: "Call of Duty: Advanced Warfare Recomp",
  game: "Call of Duty: Advanced Warfare",
  developers: ["yassinsolim"],
  publisher: "Activision",
  originalYear: 2014,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "android"],
  status: "beta",
  release: { version: "0.1.12", date: "2026-11-30" },
  sources: ["https://github.com/yassinsolim/aw-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "Call of Duty: Advanced Warfare is a 2014 first-person shooter developed by Sledgehammer Games and published by Activision. It is set in a near-future war involving private military corporation Atlas.",
  summaryEs:
    "Call of Duty: Advanced Warfare es un shooter en primera persona de 2014 desarrollado por Sledgehammer Games y publicado por Activision. Se ambienta en una guerra futurista con la corporación militar Atlas.",
  notes:
    "Static recompilation of the Xbox 360 version for Windows, Linux and Android. Requires your own two discs.",
  notesEs:
    "Recompilación estática de la versión de Xbox 360 para Windows, Linux y Android. Requiere tus propios dos discos.",
  cover: {
    src: "https://openportsgames.com/covers/generated/call-of-duty-advanced-warfare.svg",
    alt: "Call of Duty: Advanced Warfare (generated cover)",
    credit: "OpenPortsGames",
  },
};
