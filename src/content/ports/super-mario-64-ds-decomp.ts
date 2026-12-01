import type { Port } from "@/lib/ports/schema";

export const superMario64DsDecomp: Port = {
  schema: "port",
  id: "super-mario-64-ds-decomp",
  title: "Super Mario 64 DS Decompilation",
  game: "Super Mario 64 DS",
  developers: ["tangosdev"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/tangosdev/sm64ds-decomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Super%20Mario%2064%20DS%20(USA).png",
      alt: "Super Mario 64 DS gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/12/Super_Mario_64_DS_Coverart.png",
    alt: "Super Mario 64 DS (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Mario 64 DS is a 2004 platform video game developed and published by Nintendo for the Nintendo DS. It is an enhanced remake of Super Mario 64, released in 1996 for the Nintendo 64. As with the original, the game's plot centers on rescuing Princess Peach from Bowser. Players start the game with Yoshi as the playable character and gain access to Mario, Luigi, and Wario as the story progresses.",
  summaryEs: "Super Mario 64 DS es una nueva versión mejorada del videojuego de plataformas de 1996 Super Mario 64, desarrollado y publicado por Nintendo para la consola portátil Nintendo DS. Al igual que en el original, la trama gira en torno al rescate de la princesa Peach de las garras de Bowser. Los jugadores comienzan con Yoshi como personaje controlable y, a medida que avanza la historia, desbloquean a Mario, Luigi y Wario.",
  notes: "From-scratch, byte-matching decompilation of Super Mario 64 DS (Nintendo DS, 2004) into C/C++, with a live progress atlas and matching tools. The repository has no ROM or Nintendo assets; a PC port is distributed separately.",
  notesEs: "Decompilación desde cero, byte-matching, de Super Mario 64 DS (Nintendo DS, 2004) a C/C++, con atlas de progreso y herramientas de matching. El repositorio no incluye ROM ni assets de Nintendo; el port a PC se distribuye aparte.",
};
