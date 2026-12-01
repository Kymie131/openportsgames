import type { Port } from "@/lib/ports/schema";

export const armyMenSargeSHeroesPc: Port = {
  schema: "port",
  id: "army-men-sarge-s-heroes-pc",
  title: "Army Men: Sarge's Heroes (PC)",
  game: "Army Men: Sarge's Heroes",
  developers: ["RangerXT"],
  publisher: "3DO",
  originalYear: 1999,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/RangerXT/Army-Men-Sarges-Heroes-64-Recompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Army%20Men%20-%20Sarge's%20Heroes%20(USA).png",
      alt: "Army Men: Sarge's Heroes gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/75/Army_Men_Sarge%E2%80%99s_Heroes_Cover.jpg",
    alt: "Army Men: Sarge's Heroes (box art)",
    credit: "Wikipedia",
  },
  summary: "Army Men: Sarge's Heroes is a 1999 third-person shooter video game and the fourth entry in The 3DO Company's Army Men series, which are based on the green plastic figures of the same name. Its Nintendo 64 and PlayStation versions were developed and published by The 3DO Company. The port for the Dreamcast was developed by Saffire and published by Midway, while another for Microsoft Windows was published by GT Interactive.",
  summaryEs: "Army Men: Sarge's Heroes es un videojuego de acción y aventura publicado por The 3DO Company en 1999.",
  notes: "Army Men: Sarge's Heroes (3DO, 1999) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Army Men: Sarge's Heroes (3DO, 1999) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
