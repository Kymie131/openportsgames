import type { Port } from "@/lib/ports/schema";

export const MortalKombatDeception: Port = {
  schema: "port",
  id: "mortal-kombat-deception",
  title: "Mortal Kombat: Deception",
  game: "Mortal Kombat: Deception",
  developers: ["ShulkMaster"],
  publisher: "Midway Games",
  originalYear: 2004,
  portType: "decompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/ShulkMaster/mk-deception"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Mortal%20Kombat%20-%20Deception%20(USA).png",
      alt: "Mortal Kombat: Deception gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/29/MK_Deception_Cover_Artwork.jpeg",
    alt: "Mortal Kombat: Deception (cover)",
    credit: "Wikipedia",
  },
  summary: "Mortal Kombat: Deception is a 2004 fighting game developed and published by Midway. The sixth main installment in the Mortal Kombat franchise and sequel to Mortal Kombat: Deadly Alliance (2002), it was released for the PlayStation 2 (PS2) and Xbox in October 2004, the GameCube in March 2005, and for the PlayStation Portable (PSP) as Mortal Kombat: Unchained in November 2006.",
  summaryEs: "Mortal Kombat: Deception es un videojuego de lucha desarrollado y publicado por Midway Games. Fue lanzado para PlayStation 2 y Xbox en octubre de 2004, mientras que una versión para Nintendo GameCube fue publicada en marzo de 2005. Un port para la PlayStation Portable fue lanzado bajo el título Mortal Kombat: Unchained en noviembre de 2006.",
  notes: "Decomp of Mortal Kombat Deception for the Gamecube.",
  notesEs: "Decompilación de Mortal Kombat Deception para GameCube.",
};
