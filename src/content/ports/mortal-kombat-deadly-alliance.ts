import type { Port } from "@/lib/ports/schema";

export const MortalKombatDeadlyAlliance: Port = {
  schema: "port",
  id: "mortal-kombat-deadly-alliance",
  title: "Mortal Kombat: Deadly Alliance",
  game: "Mortal Kombat: Deadly Alliance",
  developers: ["ShulkMaster"],
  publisher: "Midway Games",
  originalYear: 2002,
  portType: "decompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/ShulkMaster/mk-da"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Mortal%20Kombat%20-%20Deadly%20Alliance%20(USA).png",
      alt: "Mortal Kombat: Deadly Alliance gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/32/MK_Deadly_Alliance_Cover_Art.png",
    alt: "Mortal Kombat: Deadly Alliance (cover)",
    credit: "Wikipedia",
  },
  summary: "Mortal Kombat: Deadly Alliance is a 2002 fighting game developed and published by Midway for the Xbox, PS2, GameCube, and GBA. It was the first all-new Mortal Kombat fighting game produced exclusively for home consoles, with no preceding arcade release. It is the fifth main installment in the Mortal Kombat franchise and a sequel to 1997's Mortal Kombat 4. Its story focuses on the eponymous alliance between sorcerers Quan Chi and Shang Tsung and their schemes to revive an ancient army to conquer Outworld and Earthrealm.",
  summaryEs: "Mortal Kombat: Deadly Alliance es un videojuego de peleas lanzado en 2002, desarrollado y publicado por Midway para Xbox, PlayStation 2, Nintendo GameCube y la Game Boy Advance. Fue la primera entrega de la saga Mortal Kombat principal hecha solo para consolas, dejando de lado a las máquinas arcade.",
  notes: "Mortal Kombat: Deadly Alliance.",
  notesEs: "Decompilación de Mortal Kombat: Deadly Alliance.",
};
