import type { Port } from "@/lib/ports/schema";

export const SimpsonsWrestlingRecompiled: Port = {
  schema: "port",
  id: "simpsons-wrestling-recompiled",
  title: "Simpsons Wrestling Recompiled",  game: "The Simpsons Wrestling",
  developers: ["TekRantGaming"],  publisher: "Activision",  originalYear: 2001,
  portType: "recompilation",  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "1.0.0", date: "2026-10-07" },
  sources: ["https://github.com/TekRantGaming/simpsons-wrestling-recompiled"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,  originalSystems: ["PlayStation"],  summary: "The Simpsons Wrestling is a 2001 fighting game developed by Big Ape Productions and published by Activision for the PlayStation. Simpsons characters wrestle in Springfield locations with weapons and special moves.",  summaryEs: "The Simpsons Wrestling es un juego de lucha de 2001 desarrollado por Big Ape Productions y publicado por Activision para PlayStation. Los personajes de Los Simpson luchan en escenarios de Springfield con armas y movimientos especiales.",  downloads: [
    {
      label: "Windows",
      url: "https://github.com/TekRantGaming/simpsons-wrestling-recompiled/releases/download/v1.0.0/SimpsonsWrestling-v1.0.0-windows-x64.zip",
      size: "14.9 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/TekRantGaming/simpsons-wrestling-recompiled/releases/download/v1.0.0/SimpsonsWrestling-v1.0.0-linux-x86_64.AppImage",
      size: "14.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Simpsons%20Wrestling%2C%20The%20(USA).png",
      alt: "The Simpsons Wrestling gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/f/f5/The_Simpsons_Wrestling_Coverart.png",
    alt: "The Simpsons Wrestling (box art)",
    credit: "Wikipedia",
  },
  notes:
    "The Simpsons Wrestling (PS1, USA) recompiled for Windows and Linux with psxrecomp and the TRG Launcher: 16:9, HD, 60 FPS, skip intro, everything unlocked. Bring your own disc.",
  notesEs:
    "The Simpsons Wrestling (PS1, USA) recompilado para Windows y Linux con psxrecomp y el lanzador TRG: 16:9, HD, 60 FPS, intro omitida y todo desbloqueado.",
};
