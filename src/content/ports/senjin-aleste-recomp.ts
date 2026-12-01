import type { Port } from "@/lib/ports/schema";

export const senjinAlesteRecomp: Port = {
  schema: "port",
  id: "senjin-aleste-recomp",
  title: "Senjin Aleste (Recomp)",
  game: "Senjin Aleste",
  developers: ["kazuyette"],
  publisher: "M2",
  originalYear: 2021,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "0.6.21", date: "2026-11-11" },
  sources: ["https://github.com/kazuyette/senjin-recomped"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Arcade"],
  summary:
    "Senjin Aleste is a 2021 vertically scrolling shooter developed by M2 for the arcade APM3 platform. It is part of the Aleste series.",
  summaryEs:
    "Senjin Aleste es un shooter de desplazamiento vertical de 2021 desarrollado por M2 para la plataforma arcade APM3. Forma parte de la serie Aleste.",
  notes:
    "Static recompilation for Linux x86-64, plus a Windows apm_x86.dll replacement. Requires your own copy.",
  notesEs:
    "Recompilación estática para Linux x86-64, además de un reemplazo de apm_x86.dll para Windows. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/senjin-aleste.svg",
    alt: "Senjin Aleste (generated cover)",
    credit: "OpenPortsGames",
  },
};
