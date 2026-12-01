import type { Port } from "@/lib/ports/schema";

export const superDodgeBallPc: Port = {
  schema: "port",
  id: "super-dodge-ball-pc",
  title: "Super Dodge Ball (PC)",
  game: "Super Dodge Ball",
  developers: ["saftle"],
  publisher: "Technos Japan",
  originalYear: 1988,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/saftle/Super-Dodgeball-Recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo Entertainment System"],
  summary: "Super Dodge Ball is a 1987 dodgeball video game developed and published by Technōs Japan for arcades. It is the second installment of the Kunio-kun series, with this connection not being present in international versions. It was released in North America by Leland Corporation. It was followed by a Nintendo Entertainment System version with various modifications; a remake for SNK's Neo Geo arcade system was released in 1996 as Technōs Japan's final game.",
  summaryEs: "Super Dodge Ball es un videojuego de deportes publicado por Technōs Japan en 1990.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Snaps/Super%20Dodge%20Ball%20(USA).png",
      alt: "Super Dodge Ball gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/super-dodge-ball.svg",
    alt: "Super Dodge Ball (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Super Dodge Ball (Technos Japan, 1988) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Super Dodge Ball (Technos Japan, 1988) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
