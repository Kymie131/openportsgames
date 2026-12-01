import type { Port } from "@/lib/ports/schema";

export const superMarioBrosSwitch: Port = {
  schema: "port",
  id: "super-mario-bros-switch",
  title: "Super Mario Bros. (Switch)",
  game: "Super Mario Bros.",
  developers: ["sverigeunit"],
  publisher: "Nintendo",
  originalYear: 1985,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/sverigeunit/Mario-Bros-Switch-Port"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo Entertainment System"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Snaps/Super%20Mario%20Bros.%20(World).png",
      alt: "Super Mario Bros. gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/03/Super_Mario_Bros._box.png",
    alt: "Super Mario Bros. (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Mario Bros. is a 1985 platform game developed and published by Nintendo for the Nintendo Entertainment System (NES). Directed and produced by Shigeru Miyamoto, it is the successor to the 1983 arcade game Mario Bros. and the first game in the Super Mario series. Players control Mario, or his brother Luigi in the multiplayer mode, to traverse the Mushroom Kingdom to rescue Princess Toadstool from King Koopa. They traverse side-scrolling stages while avoiding hazards such as enemies and pits and collecting power-ups such as the Super Mushroom, Fire Flower, and Starman.",
  summaryEs: "Super Mario Bros. es un videojuego de plataformas desarrollado y publicado por Nintendo para la Nintendo Entertainment System (NES). Dirigido y producido por Shigeru Miyamoto, es la secuela del arcade Mario Bros. de 1983 y el primero de la serie Super Mario. Los jugadores controlan a Mario, o a su hermano Luigi en el modo multijugador, para atravesar el Reino Champiñón y rescatar a la princesa Toadstool del rey Koopa —más tarde llamado Bowser—.",
  notes: "Super Mario Bros. (Nintendo, 1985) running on Nintendo Switch through source port. You need your own copy of the game.",
  notesEs: "Super Mario Bros. (Nintendo, 1985) en Nintendo Switch mediante port de código. Necesitas tu propia copia del juego.",
};
