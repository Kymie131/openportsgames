import type { Port } from "@/lib/ports/schema";

export const godOfWarChainsOfOlympusPc: Port = {
  schema: "port",
  id: "god-of-war-chains-of-olympus-pc",
  title: "God of War: Chains of Olympus (PC)",
  game: "God of War: Chains of Olympus",
  developers: ["DrummingBird1"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2008,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.5.0", date: "2026-11-07" },
  sources: ["https://github.com/DrummingBird1/gow-psp-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation Portable"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/DrummingBird1/gow-psp-recomp/releases/download/v1.5.0/GoW_PSP_Launcher-v1.5.0.zip",
      size: "48.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Snaps/God%20of%20War%20-%20Chains%20of%20Olympus%20(USA).png",
      alt: "God of War: Chains of Olympus gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/3a/God_of_War_Chains_of_Olympus_NA_version_front_cover.jpg",
    alt: "God of War: Chains of Olympus (box art)",
    credit: "Wikipedia",
  },
  summary: "God of War: Chains of Olympus is a 2008 action-adventure game developed by Ready at Dawn, and published by Sony Computer Entertainment (SCE). It was first released for the PlayStation Portable (PSP) handheld console on March 4, 2008. The game is the fourth installment in the God of War series, the third chronologically, and a prequel to the original God of War. It is loosely based on Greek mythology and set in ancient Greece, with vengeance as its central motif. The player controls Kratos, a Spartan warrior who serves the Olympian gods.",
  summaryEs: "God of War: Chains of Olympus es un videojuego de acción y aventura de hack and slash desarrollado por Ready at Dawn y publicado por Sony Computer Entertainment (SCE). El juego se lanzó por primera vez para la videoconsola portátil PlayStation Portable (PSP) el 4 de marzo de 2008. Es la segunda entrada derivada de la serie God of War, el cuarto juego en general, y tiene lugar entre el título de 2013 God of War: Ascension y el God of War original. Se basa libremente en la mitología griega y está ambientada en la antigua Grecia, con la venganza como motivo central.",
  notes: "God of War: Chains of Olympus (Sony Computer Entertainment, 2008) running on Windows through static recompilation. Latest release: v1.2.0. You need your own copy of the game.",
  notesEs: "God of War: Chains of Olympus (Sony Computer Entertainment, 2008) en Windows mediante recompilación estática. Última release: v1.2.0. Necesitas tu propia copia del juego.",
};
