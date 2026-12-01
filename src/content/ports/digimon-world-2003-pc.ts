import type { Port } from "@/lib/ports/schema";

export const digimonWorld2003Pc: Port = {
  schema: "port",
  id: "digimon-world-2003-pc",
  title: "Digimon World 2003 (PC)",
  game: "Digimon World 3",
  developers: ["gascarcella"],
  publisher: "Bandai",
  originalYear: 2002,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.6.1", date: "2026-10-29" },
  sources: ["https://github.com/gascarcella/dw2003recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/gascarcella/dw2003recomp/releases/download/v0.6.1/dw2003-0.6.1-windows-x86_64.zip",
      size: "5.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Digimon%20World%203%20(USA).png",
      alt: "Digimon World 3 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/43/Digimonworld3boxart.jpg",
    alt: "Digimon World 3 (box art)",
    credit: "Wikipedia",
  },
  summary: "Digimon World 3 , also known as Digimon World 2003 in Europe and Australia, is a role-playing video game for the PlayStation developed by BEC and Boom Corp, and published by Bandai. It is the third installment in the Digimon World series and it was first released in June 2002 in North America and then in July 2002 in Japan and November 2002 in Europe. The game tells the story of Junior, who begins playing an MMORPG called \"Digimon Online\" with his friends, but when terrorists attack, Junior and the other players are trapped within the game and must find a way out using his Digimon partners.",
  summaryEs: "Digimon World 3 es el tercer videojuego lanzado por Bandai para continuar la saga DW.",
  notes: "Digimon World 3 (Bandai, 2002) running on Windows through decompilation. Latest release: v0.4.0. You need your own copy of the game.",
  notesEs: "Digimon World 3 (Bandai, 2002) en Windows mediante decompilación. Última release: v0.4.0. Necesitas tu propia copia del juego.",
};
