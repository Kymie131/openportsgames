import type { Port } from "@/lib/ports/schema";

export const roadRash64Recompiled: Port = {
  schema: "port",
  id: "road-rash-64-recompiled",
  title: "Road Rash 64 Recompiled",
  game: "Road Rash 64",
  developers: ["Pacific Coast Power & Light"],
  publisher: "THQ",
  originalYear: 1999,
  genre: "racing",
  openSource: true,
  portType: "recompilation",
  platforms: ["windows", "linux"],
  status: "stable",
  release: { version: "1.4.8", date: "2026-10-16" },
  sources: ["https://github.com/linkssy2/RoadRash64Recompiled"],
  license: { spdx: "GPL-3.0" },
  verified: true,
  verifiedAt: "2026-10-27",
  originalSystems: ["Nintendo 64"],
  features: [
    "60 FPS presentation with a 30-240 FPS slider",
    "Widescreen 16:9 and 21:9 support with draw distance slider",
    "Custom music rotation and 52 local achievements",
    "Split-screen and experimental online multiplayer",
  ],
  featuresEs: [
    "Presentación a 60 FPS con deslizador de 30-240 FPS",
    "Soporte panorámico 16:9 y 21:9 con deslizador de distancia de dibujado",
    "Rotación de música personalizada y 52 logros locales",
    "Pantalla dividida y multijugador en línea experimental",
  ],
  summary: "Road Rash 64 is a 1999 racing game developed by Pacific Coast Power and Light and published by THQ for the Nintendo 64. The game is the fifth of seven entries in the Road Rash series of video games, the only entry to be published by THQ and the only entry to be released for the Nintendo 64 platform.",
  summaryEs: "Road Rash 64 es un videojuego de carreras desarrollado por Pacific Coast Power and Light y publicado por THQ para Nintendo 64. El juego es el quinto de seis entregas en la serie de videojuegos Road Rash, la única entrada publicada por THQ y la única que se lanzó para la plataforma Nintendo 64.",
  notes:
    "Native recompilation of Road Rash 64. The README discloses that AI was used extensively during development, including code changes, debugging and launcher artwork. Requires the player's own legally obtained ROM.",
  notesEs:
    "Recompilación nativa de Road Rash 64. El README declara que se usó IA de forma extensiva durante el desarrollo, incluidos cambios de código, depuración y arte del lanzador. Requiere la ROM obtenida legalmente por el jugador.",
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/linkssy2/RoadRash64Recompiled/releases/download/v1.4.9/RoadRash64Recompiled-v1.4.9-Linux-Experimental.zip",
      size: "561.8 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/linkssy2/RoadRash64Recompiled/releases/download/v1.4.9/RoadRash64Recompiled-v1.4.9-Win64.zip",
      size: "45.1 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Road%20Rash%2064%20(USA).png",
    alt: "Road Rash 64 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Road%20Rash%2064%20(USA).png",
      alt: "Road Rash 64 (screenshot)",
      credit: "Libretro",
    },
  ],
};
