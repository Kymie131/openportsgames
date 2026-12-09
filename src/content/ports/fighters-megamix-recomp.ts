import type { Port } from "@/lib/ports/schema";

export const fightersMegamixRecomp: Port = {
  schema: "port",
  id: "fighters-megamix-recomp",
  title: "Fighters Megamix Recomp",
  game: "Fighters Megamix",
  developers: ["tmcleroy"],
  publisher: "Sega",
  originalYear: 1997,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos", "android"],
  status: "beta",
  release: { version: "0.2.1", date: "2026-11-22" },
  sources: ["https://github.com/tmcleroy/fighters-megamix-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Sega Saturn"],
  summary:
    "Fighters Megamix is a 1997 fighting game developed by Sega AM2 and published by Sega for the Sega Saturn. It crosses over Virtua Fighter and Fighting Vipers characters.",
  summaryEs:
    "Fighters Megamix es un juego de lucha de 1997 desarrollado por Sega AM2 y publicado por Sega para Sega Saturn. Cruza personajes de Virtua Fighter y Fighting Vipers.",
  notes:
    "Native port of the Saturn game through static recompilation with satrecomp, for Windows, Linux, macOS and Android. Requires your own copy.",
  notesEs:
    "Port nativo del juego de Saturn mediante recompilación estática con satrecomp, para Windows, Linux, macOS y Android. Requiere tu propia copia.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/tmcleroy/fighters-megamix-recomp/HEAD/docs/screenshots/fight.jpg",
      alt: "Fighters Megamix port screenshot",
      credit: "tmcleroy/fighters-megamix-recomp",
    },
    {
      src: "https://raw.githubusercontent.com/tmcleroy/fighters-megamix-recomp/HEAD/docs/screenshots/select.jpg",
      alt: "Fighters Megamix port screenshot",
      credit: "tmcleroy/fighters-megamix-recomp",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Saturn/master/Named_Boxarts/Fighters%20Megamix%20(Europe).png",
    alt: "Fighters Megamix (box art)",
    credit: "libretro",
  },
};
