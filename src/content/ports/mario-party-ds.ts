import type { Port } from "@/lib/ports/schema";

export const MarioPartyDs: Port = {
  schema: "port",
  id: "mario-party-ds",
  title: "Mario Party DS",
  game: "Mario Party DS",
  developers: ["mariopartyrd"],
  publisher: "Nintendo",
  originalYear: 2007,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/mariopartyrd/mariopartyDS"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Mario%20Party%20DS%20(USA).png",
      alt: "Mario Party DS gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/0f/Mario_Party_DS_US_cover.jpg",
    alt: "Mario Party DS (box art)",
    credit: "Wikipedia",
  },
  summary: "Mario Party DS is a 2007 party video game developed by Hudson Soft and published by Nintendo for the Nintendo DS. It is the second handheld game in the Mario Party series, the only one to be released for the DS, and the last to be developed by Hudson Soft, as all subsequent titles have been developed by Nintendo Cube. The game was re-released on the Virtual Console for the Wii U in 2016.",
  summaryEs: "Mario Party DS es un videojuego de fiesta desarrollado por Hudson Soft y publicado por Nintendo para la Nintendo DS. Salió a la venta el 8 de noviembre de 2007 en Japón, luego distribuido para Norteamérica el 19 de noviembre y Europa el 23 de noviembre, sin embargo se relanzó en la Consola Virtual para Wii U en 2016. Es el segundo juego portátil de la serie Mario Party, así como el último hecho por Hudson Soft, ya que todos los títulos posteriores han sido producidos por NDcube.",
  notes: "Decompilation of Mario Party DS (Nintendo DS).",
  notesEs: "Decompilación de Mario Party DS (Nintendo DS).",
};
