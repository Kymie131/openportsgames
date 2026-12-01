import type { Port } from "@/lib/ports/schema";

export const scoobyDooNightOf100FrightsPc: Port = {
  schema: "port",
  id: "scooby-doo-night-of-100-frights-pc",
  title: "Scooby-Doo! Night of 100 Frights (PC)",
  game: "Scooby-Doo! Night of 100 Frights",
  developers: ["josiahg2502-glitch"],
  publisher: "THQ",
  originalYear: 2002,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.2", date: "2026-10-18" },
  sources: ["https://github.com/josiahg2502-glitch/Scooby-Doo-Refrightened"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/josiahg2502-glitch/Scooby-Doo-Refrightened/releases/download/v1.0.2/ScoobyDooRefrightened.zip",
      size: "661.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/josiahg2502-glitch/Scooby-Doo-Refrightened/HEAD/docs/screenshots/cinematic.jpg",
      alt: "Scooby-Doo! Night of 100 Frights port screenshot",
      credit: "josiahg2502-glitch/Scooby-Doo-Refrightened",
    },
    {
      src: "https://raw.githubusercontent.com/josiahg2502-glitch/Scooby-Doo-Refrightened/HEAD/docs/screenshots/courtyard.jpg",
      alt: "Scooby-Doo! Night of 100 Frights port screenshot",
      credit: "josiahg2502-glitch/Scooby-Doo-Refrightened",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/9b/Scooby-Doo%21_Night_of_100_Frights_Coverart.png",
    alt: "Scooby-Doo! Night of 100 Frights (box art)",
    credit: "Wikipedia",
  },
  summary: "Scooby-Doo! Night of 100 Frights is a 3D platform game developed by Heavy Iron Studios and published by THQ for the PlayStation 2, GameCube, and Xbox. The game was released in May 2002 in North America and was released later that year in PAL regions. It was the first Scooby-Doo! video game on sixth-generation consoles. The PlayStation 2 version became a Greatest Hits title in May 2003. The next Scooby-Doo game to be released for consoles was Scooby-Doo! Mystery Mayhem.",
  summaryEs: "Scooby-Doo! Night of 100 Frights es un videojuego de acción y aventura publicado por THQ en 2002.",
  notes: "Scooby-Doo! Night of 100 Frights (THQ, 2002) running on Windows through static recompilation. Latest release: v1.0.2. You need your own copy of the game.",
  notesEs: "Scooby-Doo! Night of 100 Frights (THQ, 2002) en Windows mediante recompilación estática. Última release: v1.0.2. Necesitas tu propia copia del juego.",
};
