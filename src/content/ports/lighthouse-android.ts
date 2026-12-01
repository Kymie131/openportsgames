import type { Port } from "@/lib/ports/schema";

export const lighthouseAndroid: Port = {
  schema: "port",
  id: "lighthouse-android",
  title: "Lighthouse (Android)",
  game: "Banjo-Kazooie",
  developers: ["izzy2lost"],
  publisher: "Nintendo",
  originalYear: 1998,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.0.2", date: "2026-08-07" },
  sources: ["https://github.com/izzy2lost/Lighthouse"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/izzy2lost/Lighthouse/releases/download/1.0.2/app-release.apk",
      size: "30.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Banjo-Kazooie%20(USA).png",
      alt: "Banjo-Kazooie gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Boxarts/Banjo-Kazooie%20(USA).png",
    alt: "Banjo-Kazooie (box art)",
    credit: "Box art",
  },
  summary: "Banjo-Kazooie is a 1998 platform game developed by Rare and published by Nintendo for the Nintendo 64. Controlling the player characters, the bear Banjo and the bird Kazooie, the player attempts to save Banjo's kidnapped sister Tooty from the witch Gruntilda. The player explores nine nonlinear worlds to gather items and progress. Using Banjo and Kazooie's traversal and combat abilities, they complete challenges such as solving puzzles, jumping over obstacles, and defeating bosses.",
  summaryEs: "Banjo-Kazooie es un videojuego de plataformas de 1998 desarrollado por la compañía británica Rare y publicado por Nintendo para Nintendo 64. Controlando a los personajes, el oso Banjo y el pájaro Kazooie, el jugador intenta salvar a la hermana secuestrada de Banjo, Tooty, de la bruja Gruntilda. Se puede explorar nueve mundos no lineales para reunir elementos y progresar. Usando las habilidades transversales y de combate de Banjo y Kazooie, completan desafíos como resolver acertijos, saltar obstáculos y derrotar a jefes.",
  notes: "Banjo-Kazooie (Nintendo, 1998) for Android (source port). Latest release: 1.0.2. Needs your own copy of the game (Banjo-Kazooie (USA) (Rev 1).z64).",
  notesEs: "Banjo-Kazooie (Nintendo, 1998) para Android (port de código). Última release: 1.0.2. Necesita tu propia copia del juego.",
};
