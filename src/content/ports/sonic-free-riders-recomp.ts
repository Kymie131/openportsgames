import type { Port } from "@/lib/ports/schema";

export const sonicFreeRidersRecomp: Port = {
  schema: "port",
  id: "sonic-free-riders-recomp",
  title: "Free Riders Recompiled",
  game: "Sonic Free Riders",
  developers: ["YuutaTsubasa"],
  publisher: "Sega",
  originalYear: 2010,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos", "android", "ios"],
  status: "beta",
  release: { version: "0.10.78", date: "2026-11-27" },
  sources: ["https://github.com/YuutaTsubasa/Free-Riders-Recompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  originalSystems: ["Xbox 360"],
  summary:
    "Sonic Free Riders is a 2010 racing video game developed by Sonic Team and published by Sega for the Xbox 360. The game requires the use of Microsoft's Kinect peripheral for its motion controls and served as one of its launch titles in November 2010. Sonic Free Riders is the seventh racing game in the Sonic the Hedgehog series, and the third entry in the Sonic Riders trilogy, following Sonic Riders: Zero Gravity. The game's story centers on a World Grand Prix hosted by a disguised Doctor Eggman, who secretly plans to gather data from the competitors to program into his robots.",
  summaryEs:
    "Sonic Free Riders es un videojuego de carrera de la serie Sonic the Hedgehog. Es el tercer videojuego de la serie de Sonic Riders, después de Sonic Riders: Zero Gravity. Este juego cuenta con modo multijugador en línea de hasta 8 jugadores. Se trataba de un título de lanzamiento Kinect, publicado el 4 de noviembre de 2010 en América del Norte, 10 de noviembre de 2010 en Europa y el 20 de noviembre de 2010 en Japón.",
  notes:
    "Static recompilation of Sonic Free Riders (Xbox 360) with XenonRecomp and XenosRecomp. It adds controller/keyboard play, Kinect v1/v2 and webcam motion controls on Windows, custom VRM avatars and native builds for Windows, Linux, macOS, Android and iOS. Still a work in progress; requires your own disc.",
  notesEs:
    "Recompilación estática de Sonic Free Riders (Xbox 360) con XenonRecomp y XenosRecomp. Añade mando/teclado, controles por movimiento con Kinect v1/v2 y webcam en Windows, avatares VRM personalizados y builds nativas para Windows, Linux, macOS, Android e iOS. Sigue en progreso; requiere tu propio disco.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/YuutaTsubasa/Free-Riders-Recompiled/releases/download/v0.10.78/FreeRidersRecompiled-0.10.78-windows-x64.zip",
      size: "66.3 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/YuutaTsubasa/Free-Riders-Recompiled/releases/download/v0.10.78/FreeRidersRecompiled-0.10.78-linux-x64.tar.gz",
      size: "59.4 MB",
    },
    {
      label: "Android",
      url: "https://github.com/YuutaTsubasa/Free-Riders-Recompiled/releases/download/v0.10.78/FreeRidersRecompiled-0.10.78-android-arm64.apk",
      size: "101.4 MB",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/3f/Sonic_Free_Riders_Box_Artwork.jpg",
    alt: "Sonic Free Riders (box art)",
    credit: "Wikipedia",
  },
};
