import type { Port } from "@/lib/ports/schema";

export const mechwarriorMw1Port: Port = {
  schema: "port",
  id: "mechwarrior-mw1-port",
  title: "MechWarrior (MW1-Port)",
  game: "MechWarrior",
  developers: ["BatMahn"],
  publisher: "Activision",
  originalYear: 1989,
  portType: "reimplementation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "beta",
  release: { version: "0.3", date: "2026-11-16" },
  sources: ["https://github.com/BatMahn/MW1-Port"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-02",
  originalSystems: ["MS-DOS"],
  summary:
    "MechWarrior is a 1989 mech simulation developed by Dynamix and published by Activision. Players pilot BattleMechs and manage a mercenary company.",
  summaryEs:
    "MechWarrior es una simulación de mechs de 1989 desarrollada por Dynamix y publicada por Activision. Los jugadores pilotan BattleMechs y gestionan una compañía mercenaria.",
  notes:
    "Native port of the 1989 DOS and 1992 PC-98 versions for Windows, Linux and macOS. Requires your own game files.",
  notesEs:
    "Port nativo de las versiones de DOS de 1989 y PC-98 de 1992 para Windows, Linux y macOS. Requiere tus propios archivos del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/DOS/master/Named_Boxarts/MechWarrior%20(1989).png",
    alt: "MechWarrior (box art)",
    credit: "libretro",
  },
};
