import type { Port } from "@/lib/ports/schema";

export const WiiPlay: Port = {
  schema: "port",
  id: "wii-play",
  title: "Wii Play",
  game: "Wii Play",
  developers: ["akiramusic000"],
  publisher: "Nintendo",
  originalYear: 2006,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/akiramusic000/Rhae"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Wii%20Play%20(USA).png",
      alt: "Wii Play gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Wii/Named_Boxarts/Wii%20Play%20(Europe)%20(En,Fr,De,Es,It)%20(Rev%201).png",
    alt: "Wii Play (box art)",
    credit: "Box art",
  },
  summary: "Wii Play is a 2006 party video game developed and published by Nintendo for the Wii. It was released as a launch game for the console in Japan, Europe, and Australia in December 2006, and was released in North America in February 2007. The game features nine minigames, including a Duck Hunt-esque shooting range, a fishing game, and a billiards game, each of which are designed to showcase the features of the Wii Remote controller.",
  summaryEs: "Wii Play es un juego disponible para la consola Wii, que consiste en revelar todas las cualidades del control remoto Wii mediante diversos y divertidos minijuegos. Este juego viene con un control remoto Wii de regalo, con el objetivo de aumentar la diversión entre los jugadores.",
  notes: "Decompilation of Wii Play (RHAE01).",
  notesEs: "Decompilación de Wii Play (RHAE01).",
};
