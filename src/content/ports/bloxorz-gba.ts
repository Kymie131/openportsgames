import type { Port } from "@/lib/ports/schema";

export const bloxorzGba: Port = {
  schema: "port",
  id: "bloxorz-gba",
  title: "Bloxorz (GBA)",
  game: "Bloxorz",
  developers: ["Jacob Coughenour"],
  publisher: "DX Interactive",
  originalYear: 2007,
  portType: "reimplementation",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: null, date: null },
  sources: ["https://github.com/jacobcoughenour/bloxorz_gba"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Web"],
  summary:
    "Bloxorz is a 2007 browser puzzle game created by Damien Clarke of DX Interactive. The player rolls a rectangular block across tile maps and must drop it upright into the exit hole.",
  summaryEs:
    "Bloxorz es un juego de puzles de navegador de 2007 creado por Damien Clarke, de DX Interactive. El jugador hace rodar un bloque rectangular por mapas de baldosas y debe dejarlo caer de pie en la salida.",
  notes:
    "Complete GBA remake built with Butano. It includes all 33 levels from the Flash original, converts the sprites and level data into GBA tilesets, and can be played in an emulator or from a flash cartridge.",
  notesEs:
    "Remake completo para GBA hecho con Butano. Incluye los 33 niveles del original Flash, convierte los sprites y los datos de nivel en tilesets de GBA y puede jugarse en emulador o desde un cartucho flash.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/78/Bloxorz_title_screen.png",
    alt: "Bloxorz (box art)",
    credit: "Wikipedia",
  },
};
