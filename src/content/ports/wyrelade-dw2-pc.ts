import type { Port } from "@/lib/ports/schema";

export const wyreladeDw2Pc: Port = {
  schema: "port",
  id: "wyrelade-dw2-pc",
  title: "Digimon World 2",
  game: "Digimon World 2",
  developers: ["Wyrelade"],
  publisher: "Bandai",
  originalYear: 2000,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.0-beta", date: "2026-10-15" },
  sources: ["https://github.com/Wyrelade/DW2-PC"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Wyrelade/DW2-PC/releases/download/v1.0.0-beta/DW2-PC-windows-x64.zip",
      size: "3.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Wyrelade/DW2-PC/HEAD/misc/screenshots/battle-2.jpg",
      alt: "Digimon World 2 port screenshot",
      credit: "Wyrelade/DW2-PC",
    },
    {
      src: "https://raw.githubusercontent.com/Wyrelade/DW2-PC/HEAD/misc/screenshots/battle.jpg",
      alt: "Digimon World 2 port screenshot",
      credit: "Wyrelade/DW2-PC",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Digimon%20World%202%20(USA).png",
    alt: "Digimon World 2 (box art)",
    credit: "Box art",
  },
  summary: "Digimon World 2 is a dungeon crawler video game developed by BEC and published by Bandai for the PlayStation as part of their Digimon series. It is the sequel to the original Digimon World, and was released in Japan in July 2000 and North America the following year in April 2001. The player controls Akira, a Digimon Tamer whose goal is to climb to the top of the Digimon World.",
  summaryEs: "Digimon World 2 es el segundo videojuego de la franquicia Digimon World, con un estilo de juego de calabozos. En esta entrega, el jugador controla a Akira, una joven , miembro de los Guard Tamers, cuyo deber es proteger el Digimundo de cualquier amenaza.",
  notes: "Digimon World 2: decompilation by Wyrelade for Windows. Bring your own copy of the game.",
  notesEs: "Digimon World 2: decompilación de Wyrelade para Windows. Aporta tu propia copia del juego.",
};
