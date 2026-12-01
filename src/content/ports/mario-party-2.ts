import type { Port } from "@/lib/ports/schema";

export const MarioParty2: Port = {
  schema: "port",
  id: "mario-party-2",
  title: "Mario Party 2",
  game: "Mario Party 2",
  developers: ["mariopartyrd"],
  publisher: "Nintendo",
  originalYear: 1999,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/mariopartyrd/marioparty2"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Mario%20Party%202%20(USA).png",
      alt: "Mario Party 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/23/Marioparty2.jpg",
    alt: "Mario Party 2 (box art)",
    credit: "Wikipedia",
  },
  summary: "Mario Party 2 is a 1999 party video game developed by Hudson Soft and published by Nintendo for the Nintendo 64. The second game in the Mario Party series, it was released in Japan on December 17, 1999, North America on January 24, 2000, and in PAL regions on October 13, 2000. The game received mostly positive reviews from critics, who praised the improvements over the original, as well as the multiplayer and minigames, but criticized the lack of originality, while graphics received a mixed to positive response.",
  summaryEs: "Mario Party 2 es un videojuego de tablero multitemático desarrollado por Hudson Soft y publicado por Nintendo para su videoconsola Nintendo 64. El juego fue comercializado en Japón el 17 de diciembre de 1999, y en Estados Unidos, Europa y Australia los días 24 de enero, 12 de octubre y 6 de noviembre del 2000 respectivamente.",
  notes: "Mario Party 2 US Decomp.",
  notesEs: "Decompilación de Mario Party 2 (US).",
};
