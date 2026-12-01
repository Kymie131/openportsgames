import type { Port } from "@/lib/ports/schema";

export const superMarioWorld3ds: Port = {
  schema: "port",
  id: "super-mario-world-3ds",
  title: "Super Mario World (3DS)",
  game: "Super Mario World",
  developers: ["VibeMonkey999"],
  publisher: "Nintendo",
  originalYear: 1990,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["3ds"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/VibeMonkey999/smw3ds"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Super Nintendo"],
  summary:
    "Super Mario World is a 1990 platformer developed and published by Nintendo for the Super Nintendo. Mario explores Dinosaur Land to rescue Princess Peach from Bowser and his Koopalings.",
  summaryEs:
    "Super Mario World es un plataformas de 1990 desarrollado y publicado por Nintendo para Super Nintendo. Mario explora Dinosaur Land para rescatar a la Princesa Peach de Bowser y sus Koopalings.",
  notes:
    "Native 3DS port built on the snesrev/smw C reimplementation. It adds widescreen, stereoscopic 3D, Luigi play, save states, cheats and a bottom-screen menu, and runs at full speed on Old and New 3DS. Requires your own ROM.",
  notesEs:
    "Port nativo para 3DS basado en la reimplementación en C snesrev/smw. Añade pantalla ancha, 3D estereoscópico, juego con Luigi, save states, trucos y un menú en la pantalla inferior, y va a velocidad completa en Old y New 3DS. Requiere tu propia ROM.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Snaps/Super%20Mario%20World%20(USA).png",
      alt: "Super Mario World gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/super-mario-world.svg",
    alt: "Super Mario World (generated cover)",
    credit: "OpenPortsGames",
  },
};
