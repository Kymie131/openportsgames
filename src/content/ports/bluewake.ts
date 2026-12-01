import type { Port } from "@/lib/ports/schema";

export const bluewake: Port = {
  schema: "port",
  id: "bluewake",
  title: "BlueWake (The Wind Waker)",
  game: "The Legend of Zelda: The Wind Waker",
  developers: ["chrissotraidis"],
  publisher: "Nintendo",
  originalYear: 2002,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["macos","ios","windows","linux","android"],
  status: "beta",
  release: { version: "0.11.0", date: "2026-11-08" },
  sources: ["https://github.com/chrissotraidis/bluewake"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  related: ["wind-waker-recomp","wind-waker-hd-recomp"],
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/chrissotraidis/bluewake/releases/download/v0.11.0/BlueWake-v0.11.0-linux-x86_64.AppImage",
      size: "231.2 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/chrissotraidis/bluewake/releases/download/v0.11.0/BlueWake-v0.11.0-windows-x64.zip",
      size: "202.5 MB",
    },
    {
      label: "iOS",
      url: "https://github.com/chrissotraidis/bluewake/releases/download/v0.11.0/BlueWake-v0.11.0-ios-unsigned.ipa",
      size: "5.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/The%20Legend%20of%20Zelda_%20The%20Wind%20Waker%20(USA).png",
      alt: "The Legend of Zelda: The Wind Waker gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/79/The_Legend_of_Zelda_The_Wind_Waker.jpg",
    alt: "The Legend of Zelda: The Wind Waker (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: The Wind Waker is a 2002 action-adventure game developed and published by Nintendo for the GameCube. An installment in The Legend of Zelda series, it was released in Japan on December 13, 2002, in North America on March 23, 2003, and in Europe on May 2, 2003.",
  summaryEs: "The Legend of Zelda: The Wind Waker, conocido en Japón como Zelda no Densetsu: Kaze no Takuto , es un videojuego de acción-aventura de 2002 desarrollado por la filial EAD y distribuido por Nintendo para la videoconsola Nintendo GameCube. Es el décimo lanzamiento de la franquicia The Legend of Zelda y la precuela directa de The Legend of Zelda: Phantom Hourglass, de Nintendo DS.",
  notes: "BlueWake: The Legend of Zelda: The Wind Waker (GameCube, 2002) recompiled natively for macOS, iOS, Windows, Linux and Android. Bring your own game disc. Latest release: v0.8.0.",
  notesEs: "BlueWake: The Legend of Zelda: The Wind Waker (GameCube, 2002) recompilado de forma nativa para macOS, iOS, Windows, Linux y Android. Aporta tu propio disco del juego. Última release: v0.8.0.",
};
