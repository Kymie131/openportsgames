import type { Port } from "@/lib/ports/schema";

export const finalFantasyViiiRecomp: Port = {
  schema: "port",
  id: "final-fantasy-viii-recomp",
  title: "Final Fantasy VIII Recompiled",
  game: "Final Fantasy VIII",
  developers: ["alexbeavs"],
  publisher: "Square",
  originalYear: 1999,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.1", date: "2026-09-30" },
  sources: ["https://github.com/alexbeavs-ps1-ports/final-fantasy-viii-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Final Fantasy VIII is a 1999 role-playing video game developed and published by Square for the PlayStation console. It is the eighth main installment in the Final Fantasy series. Set on an unnamed fantasy world with science fiction elements, the game follows a group of young mercenaries, led by Squall Leonhart, as they are drawn into a conflict sparked by a sorceress named Edea Kramer who seized control of a powerful military state.",
  summaryEs: "Final Fantasy VIII es un videojuego de tipo RPG desarrollado por Squaresoft en 1999 para el sistema PlayStation, aunque posteriormente salió una versión para PC. Es la octava entrega de la serie de videojuegos Final Fantasy. Este juego se aleja de la tónica de fantasía mostrada en las entregas anteriores enfocándose en presentar a personajes más realistas y el primero en contar con un tema musical cantado para el juego. El juego costó en total para su realización unos tres mil millones de Yenes en Japón.",
  notes:
    "Recompilation of Final Fantasy VIII (PS1, USA SLUS-00892) with PSXRecomp and the recomp-ui launcher. It needs your own disc and a European SCPH-5502/5552 BIOS; the wizard generates and compiles the game on your machine. Published as release candidate 0.1.0, with gameplay acceptance still pending.",
  notesEs:
    "Recompilación de Final Fantasy VIII (PS1, USA SLUS-00892) con PSXRecomp y el lanzador recomp-ui. Necesita tu propio disco y una BIOS europea SCPH-5502/5552; el asistente genera y compila el juego en tu equipo. Publicada como candidata 0.1.0, con la aceptación de gameplay todavía pendiente.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/final-fantasy-viii-recomp/releases/download/v0.1.1/final-fantasy-viii-0.1.1-windows-x64.zip",
      size: "25.0 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/final-fantasy-viii-recomp/releases/download/v0.1.1/final-fantasy-viii-0.1.1-linux-x64.zip",
      size: "23.1 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/final-fantasy-viii-recomp/releases/download/v0.1.1/final-fantasy-viii-0.1.1-macos-x64.zip",
      size: "22.5 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/final-fantasy-viii-recomp/releases/download/v0.1.1/final-fantasy-viii-0.1.1-macos-arm64.zip",
      size: "21.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Final%20Fantasy%20VIII%20(USA).png",
      alt: "Final Fantasy VIII gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Final%20Fantasy%20VIII%20(Europe,%20Australia).png",
    alt: "Final Fantasy VIII (box art)",
    credit: "Box art",
  },
};
