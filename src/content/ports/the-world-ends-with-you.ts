import type { Port } from "@/lib/ports/schema";

export const TheWorldEndsWithYou: Port = {
  schema: "port",
  id: "the-world-ends-with-you",
  title: "The World Ends with You",
  game: "The World Ends with You",
  developers: ["Yotona"],
  publisher: "Square Enix",
  originalYear: 2007,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Yotona/twewy"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/World%20Ends%20with%20You%2C%20The%20(USA).png",
      alt: "The World Ends with You gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/f/fb/The_World_Ends_With_You.jpg",
    alt: "The World Ends with You (box art)",
    credit: "Wikipedia",
  },
  summary: "The World Ends with You is an action role-playing game co-developed by Square Enix and Jupiter for the Nintendo DS. Set in the modern-day Shibuya shopping district of Tokyo, The World Ends with You features a distinctive art style and urban fantasy elements inspired by Shibuya and its youth culture. Development was inspired by elements of Jupiter's previous handheld game, Kingdom Hearts: Chain of Memories. It was released in Japan in July 2007, and in PAL regions and North America in April 2008. Later, an enhanced port by h.a.n.d.",
  summaryEs: "The World Ends with You es un videojuego de rol de acción desarrollado por el equipo de Kingdom Hearts y Jupiter para la consola portátil Nintendo DS. Fue lanzado en Japón en julio de 2007, y en Europa y Norteamérica en abril de 2008. El desarrollo se inspiró en elementos del juego anterior de Jupiter.",
  notes: 'A reverse engineered implementation of "The World Ends With You" for the Nintendo DS.',
  notesEs: "Reimplementación por ingeniería inversa de «The World Ends With You» para Nintendo DS.",
};
