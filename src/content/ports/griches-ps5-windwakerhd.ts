import type { Port } from "@/lib/ports/schema";

export const grichesPs5Windwakerhd: Port = {
  schema: "port",
  id: "griches-ps5-windwakerhd",
  title: "The Legend of Zelda: The Wind Waker HD (PS5)",
  game: "The Legend of Zelda: The Wind Waker HD",
  developers: ["griches"],
  publisher: "Nintendo",
  originalYear: 2013,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ps5"],
  status: "beta",
  release: { version: "1.1.0", date: "2026-10-13" },
  sources: ["https://github.com/griches/PS5_WindWakerHD"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Wii U"],
  downloads: [
    {
      label: "PS5",
      url: "https://github.com/griches/PS5_WindWakerHD/releases/download/v1.1.0/wwhd-ps5-kit-1.1.0.zip",
      size: "33.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii_U/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20The%20Wind%20Waker%20HD%20(USA%2C%20Asia)%20(En%2CFr%2CEs).png",
      alt: "The Legend of Zelda: The Wind Waker HD gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/79/The_Legend_of_Zelda_The_Wind_Waker.jpg",
    alt: "The Legend of Zelda: The Wind Waker HD (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: The Wind Waker is a 2002 action-adventure game developed and published by Nintendo for the GameCube. An installment in The Legend of Zelda series, it was released in Japan on December 13, 2002, in North America on March 23, 2003, and in Europe on May 2, 2003.",
  summaryEs: "The Legend of Zelda: The Wind Waker HD es un videojuego de acción y aventura publicado por Nintendo en 2013.",
  notes: "The Legend of Zelda: The Wind Waker HD: native PS5 homebrew port by griches. Bring your own copy of the game.",
  notesEs: "The Legend of Zelda: The Wind Waker HD: port homebrew nativo para PS5 de griches. Aporta tu propia copia del juego.",
};
