import type { Port } from "@/lib/ports/schema";

export const port007QuantumOfSolacePc: Port = {
  schema: "port",
  id: "007-quantum-of-solace-pc",
  title: "007: Quantum of Solace (PC)",
  game: "007: Quantum of Solace",
  developers: ["thegh0sts"],
  publisher: "Activision",
  originalYear: 2008,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.5", date: "2026-11-30" },
  sources: ["https://github.com/thegh0sts/007-QOS-X360-PORT"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "007: Quantum of Solace is a 2008 first-person shooter developed by Treyarch and published by Activision. It adapts the Casino Royale and Quantum of Solace films.",
  summaryEs:
    "007: Quantum of Solace es un shooter en primera persona de 2008 desarrollado por Treyarch y publicado por Activision. Adapta las películas Casino Royale y Quantum of Solace.",
  notes:
    "PC recompilation of the Xbox 360 version using ReXGlue. Requires your own copy of the game.",
  notesEs:
    "Recompilación para PC de la versión de Xbox 360 con ReXGlue. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/007-quantum-of-solace.svg",
    alt: "007: Quantum of Solace (generated cover)",
    credit: "OpenPortsGames",
  },
};
