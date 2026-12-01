import type { Port } from "@/lib/ports/schema";

export const arefdsgMk64recomp: Port = {
  schema: "port",
  id: "arefdsg-mk64recomp",
  title: "Mario Kart 64 (MK64Recomp)",
  game: "Mario Kart 64",
  developers: ["arefdsg"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.0", date: "2025-05-28" },
  sources: ["https://github.com/arefdsg/MK64Recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  summary: "Mario Kart 64 is a 1996 kart racing game for the Nintendo 64 (N64). Developed and published by Nintendo, it is the second installment in the Mario Kart series after 1992's Super Mario Kart. The game retains the gameplay of its predecessor: the player, controlling a Mario franchise character, races opponents around tracks based on locales from the Super Mario platform games. Tracks contain obstacles to slow the player down and item boxes which give the player power-ups to aid in their progress.",
  summaryEs: "Mario Kart 64 es un videojuego de carreras para la Nintendo 64 (N64). Desarrollado y publicado por Nintendo, es la segunda entrega de la serie Mario Kart tras Super Mario Kart de 1992. Conserva la mecánica de su predecesor: el jugador, que controla a un personaje de la franquicia Mario, compite contra sus rivales en circuitos basados en escenarios de los plataformas de Super Mario. Contienen obstáculos para frenarlo y cajas de objetos que le proporcionan potenciadores para ayudarle a avanzar.",
  notes: "Mario Kart 64: static recompilation by arefdsg for Windows. Bring your own copy of the game.",
  notesEs: "Mario Kart 64: recompilación estática de arefdsg para Windows. Aporta tu propia copia del juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/arefdsg/MK64Recomp/releases/download/1.0.0/MK64Recompiled-v1.0.0-Windows.zip",
      size: "24.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Mario%20Kart%2064%20(USA).png",
      alt: "Mario Kart 64 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a1/Mario_Kart_64.jpg",
    alt: "Mario Kart 64 (box art)",
    credit: "Wikipedia",
  },
};
