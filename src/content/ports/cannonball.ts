import type { Port } from "@/lib/ports/schema";

export const cannonball: Port = {
  schema: "port",
  id: "cannonball",
  title: "CannonBall",
  game: "OutRun",
  developers: ["djyt"],
  publisher: "Sega",
  originalYear: 1986,
  portType: "reimplementation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "stable",
  release: { version: "0.34", date: "2021-04-26" },
  sources: ["https://github.com/djyt/cannonball"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["Arcade"],
  summary: "OutRun is a racing game in 2024.",
  summaryEs: "OutRun es un videojuego de carreras en 2024.",
  notes:
    "CannonBall is an enhanced OutRun engine that runs the arcade game with 60 FPS, widescreen and new tracks. It needs the original OutRun ROM and builds for Windows, Linux and macOS.",
  notesEs:
    "CannonBall es un motor mejorado de OutRun que ejecuta el juego arcade con 60 FPS, widescreen y pistas nuevas. Necesita la ROM original de OutRun y compila para Windows, Linux y macOS.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/djyt/cannonball/releases/download/v0.34/cannonball-v034-w64.zip",
      size: "772 KB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Boxarts/OutRun%20(USA,%20Europe).png",
    alt: "OutRun (cover)",
    credit: "Box art",
  },
};
