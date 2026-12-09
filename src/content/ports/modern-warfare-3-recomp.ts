import type { Port } from "@/lib/ports/schema";

export const modernWarfare3Recomp: Port = {
  schema: "port",
  id: "modern-warfare-3-recomp",
  title: "Call of Duty: Modern Warfare 3 Recomp",
  game: "Call of Duty: Modern Warfare 3",
  developers: ["yassinsolim"],
  publisher: "Activision",
  originalYear: 2011,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "android"],
  status: "beta",
  release: { version: "0.1.17", date: "2026-11-30" },
  sources: ["https://github.com/yassinsolim/mw3-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "Call of Duty: Modern Warfare 3 is a 2011 first-person shooter developed by Infinity Ward and Sledgehammer Games and published by Activision. It concludes the Modern Warfare trilogy against Makarov.",
  summaryEs:
    "Call of Duty: Modern Warfare 3 es un shooter en primera persona de 2011 desarrollado por Infinity Ward y Sledgehammer Games y publicado por Activision. Cierra la trilogía Modern Warfare contra Makarov.",
  notes:
    "Static recompilation of the Xbox 360 version for Windows, Linux and Android. Requires your own disc.",
  notesEs:
    "Recompilación estática de la versión de Xbox 360 para Windows, Linux y Android. Requiere tu propio disco.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/bf/Call_of_Duty_Modern_Warfare_3_box_art.png",
    alt: "Call of Duty: Modern Warfare 3 (box art)",
    credit: "Wikipedia",
  },
};
