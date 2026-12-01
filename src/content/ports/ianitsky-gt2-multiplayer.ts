import type { Port } from "@/lib/ports/schema";

export const ianitskyGt2Multiplayer: Port = {
  schema: "port",
  id: "ianitsky-gt2-multiplayer",
  title: "Gran Turismo 2 (gt2-multiplayer)",
  game: "Gran Turismo 2",
  developers: ["ianitsky"],
  publisher: "Sony Computer Entertainment",
  originalYear: 1999,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.1", date: "2026-09-12" },
  sources: ["https://github.com/ianitsky/gt2-multiplayer"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/ianitsky/gt2-multiplayer/releases/download/1.0.1/1.0.1-game-win.zip",
      size: "62.5 MB",
    },
    {
      label: "Windows x64",
      url: "https://github.com/ianitsky/gt2-multiplayer/releases/download/1.0.1/1.0.1-relay-win-x64.zip",
      size: "30.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Gran%20Turismo%202%20(USA)%20(Arcade%20Mode).png",
      alt: "Gran Turismo 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6b/GranTurismo2.jpg",
    alt: "Gran Turismo 2 (box art)",
    credit: "Wikipedia",
  },
  summary: "Gran Turismo 2 is a 1999 sim racing video game developed by Polyphony Digital and published by Sony Computer Entertainment for the PlayStation. It is the sequel to Gran Turismo, the second installment of the Gran Turismo series, and the first video game to be developed by Polyphony Digital.",
  summaryEs: "Gran Turismo 2 es un videojuego de carreras para la PlayStation de Sony. Gran Turismo 2 fue desarrollado por Polyphony Digital y publicado por Sony Computer Entertainment en 1999. Es la secuela de Gran Turismo. Fue bien recibido de forma pública y crítica, con 1.71 millones de copias en Japón, 20.000 en el sudeste asiático, 3.96 millones en América del Norte y 3.68 millones en Europa por un total de 9.37 millones de copias al 30 de abril de 2008, y, finalmente, convertirse en un juego de Sony Greatest Hits. El título recibió un promedio de 93% en el agregado de Metacritic.",
  notes: "Gran Turismo 2: static recompilation by ianitsky for Windows. Bring your own copy of the game.",
  notesEs: "Gran Turismo 2: recompilación estática de ianitsky para Windows. Aporta tu propia copia del juego.",
};
