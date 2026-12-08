import type { Port } from "@/lib/ports/schema";

export const ssx2012Recomp: Port = {
  schema: "port",
  id: "ssx-2012-recomp",
  title: "SSX (2012) (Recomp)",
  game: "SSX",
  developers: ["AmarilloNL"],
  publisher: "EA Sports",
  originalYear: 2012,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "2.1.0", date: "2026-12-04" },
  sources: ["https://github.com/AmarilloNL/ssx-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox 360"],
  summary:
    "SSX is a 2012 snowboarding game developed by EA Canada and published by EA Sports. It rebooted the SSX series with survival and racing events on real-world mountains.",
  summaryEs:
    "SSX es un juego de snowboard de 2012 desarrollado por EA Canada y publicado por EA Sports. Reinició la serie SSX con pruebas de supervivencia y carreras en montañas reales.",
  notes: "Native Windows recompilation of the Xbox 360 game. Requires your own ISO.",
  notesEs: "Recompilación nativa para Windows del juego de Xbox 360. Requiere tu propia ISO.",
  cover: {
    src: "https://openportsgames.com/covers/generated/ssx.svg",
    alt: "SSX (generated cover)",
    credit: "OpenPortsGames",
  },
};
