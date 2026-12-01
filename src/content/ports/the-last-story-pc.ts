import type { Port } from "@/lib/ports/schema";

export const theLastStoryPc: Port = {
  schema: "port",
  id: "the-last-story-pc",
  title: "The Last Story (PC)",
  game: "The Last Story",
  developers: ["vs-sr-dev"],
  publisher: "Nintendo",
  originalYear: 2011,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/vs-sr-dev/pc-thelaststory"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  summary: "The Last Story is an action role-playing game developed by Mistwalker and AQ Interactive and published by Nintendo for the Wii. It was released in Japan in January 2011, Europe in February 2012 and North America by Xseed Games in August 2012. The Last Story takes place upon the island fortress of Lazulis, in a world that is slowly being drained of life by an unknown force. The story focuses on a group of mercenaries looking for work on Lazulis; one of their number, Zael, dreams of becoming a knight.",
  summaryEs: "The Last Story es un videojuego de acción y rol desarrollado por Mistwalker y AQ Interactive y publicado por Nintendo para la videoconsola Wii. Se ha observado que tanto el nombre del juego como el logotipo son muy similares a la serie Final Fantasy.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Last%20Story%2C%20The%20(USA)%20(En%2CFr%2CEs).png",
      alt: "The Last Story gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Wii/Named_Boxarts/The%20Last%20Story%20(USA).png",
    alt: "The Last Story (box art)",
    credit: "libretro",
  },
  notes: "The Last Story (Nintendo, 2011) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "The Last Story (Nintendo, 2011) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
