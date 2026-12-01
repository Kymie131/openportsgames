import type { Port } from "@/lib/ports/schema";

export const ssx2012Pc: Port = {
  schema: "port",
  id: "ssx-2012-pc",
  title: "SSX (2012) (PC)",
  game: "SSX",
  developers: ["MnkyArts"],
  publisher: "EA Sports",
  originalYear: 2012,
  portType: "reimplementation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.4.2", date: "2026-11-22" },
  sources: ["https://github.com/MnkyArts/ProjectAvalanche"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "SSX is a 2012 snowboarding game developed by EA Canada and published by EA Sports. It rebooted the SSX series with survival and racing events on real-world mountains.",
  summaryEs:
    "SSX es un juego de snowboard de 2012 desarrollado por EA Canada y publicado por EA Sports. Reinició la serie SSX con pruebas de supervivencia y carreras en montañas reales.",
  notes:
    "Native PC port decoded from the Xbox 360 disc and rebuilt in Rust on Bevy. Requires your own copy.",
  notesEs:
    "Port nativo para PC decodificado del disco de Xbox 360 y reconstruido en Rust sobre Bevy. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/ssx.svg",
    alt: "SSX (generated cover)",
    credit: "OpenPortsGames",
  },
};
