import type { Port } from "@/lib/ports/schema";

export const blizz127BraveFencerMusashiDecompPort: Port = {
  schema: "port",
  id: "blizz127-brave-fencer-musashi-decomp-port",
  title: "Brave Fencer Musashi",
  game: "Brave Fencer Musashi",
  developers: ["Blizz127"],
  publisher: "Square",
  originalYear: 1998,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Blizz127/Brave-Fencer-Musashi-decomp-port"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  wip: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/Blizz127/Brave-Fencer-Musashi-decomp-port/releases/download/bfm-r38-61c60516d/bfm-r38-61c60516d-linux-x86_64.tar.gz",
      size: "9.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Brave%20Fencer%20Musashi%20(USA).png",
      alt: "Brave Fencer Musashi gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Brave%20Fencer%20Musashi%20(USA).png",
    alt: "Brave Fencer Musashi (box art)",
    credit: "Box art",
  },
  summary: "Brave Fencer Musashi is a 1998 platform video game developed and published by Square for the PlayStation. The game involves real-time sword-based combat in a 3D environment; it also features segments of voiced over dialogue and role-playing game elements such as a day-night cycle and resting to restore energy.",
  summaryEs: "Brave Fencer Musashi es un videojuego de rol de acción desarrollado y publicado por Square en 1998 para la consola doméstica PlayStation. El juego implica combates con espadas en tiempo real en un entorno 3D; también presenta segmentos de diálogos con voz y elementos de juegos de rol, como un ciclo día-noche y descanso para recuperar energía.",
  notes: "Brave Fencer Musashi: source port by Blizz127 for Windows, Linux. Bring your own copy of the game.",
  notesEs: "Brave Fencer Musashi: source port de Blizz127 para Windows, Linux. Aporta tu propia copia del juego.",
};
