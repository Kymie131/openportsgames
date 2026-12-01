import type { Port } from "@/lib/ports/schema";

export const spaghettikartAndroid: Port = {
  schema: "port",
  id: "spaghettikart-android",
  title: "SpaghettiKart (Android)",
  game: "Mario Kart 64",
  developers: ["izzy2lost"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "source-port",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "2.0.0", date: "2026-08-03" },
  sources: ["https://github.com/izzy2lost/SpaghettiKart"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/izzy2lost/SpaghettiKart/releases/download/2.0.0/app-release.apk",
      size: "32.6 MB",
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
  summary: "Mario Kart 64 is a 1996 kart racing game for the Nintendo 64 (N64). Developed and published by Nintendo, it is the second installment in the Mario Kart series after 1992's Super Mario Kart. The game retains the gameplay of its predecessor: the player, controlling a Mario franchise character, races opponents around tracks based on locales from the Super Mario platform games. Tracks contain obstacles to slow the player down and item boxes which give the player power-ups to aid in their progress.",
  summaryEs: "Mario Kart 64 es un videojuego de carreras para la Nintendo 64 (N64). Desarrollado y publicado por Nintendo, es la segunda entrega de la serie Mario Kart tras Super Mario Kart de 1992. Conserva la mecánica de su predecesor: el jugador, que controla a un personaje de la franquicia Mario, compite contra sus rivales en circuitos basados en escenarios de los plataformas de Super Mario. Contienen obstáculos para frenarlo y cajas de objetos que le proporcionan potenciadores para ayudarle a avanzar.",
  notes: "Mario Kart 64 (Nintendo, 1996) for Android (source port). Latest release: 2.0.0. Needs your own copy of the game (Mario Kart 64 (USA).z64).",
  notesEs: "Mario Kart 64 (Nintendo, 1996) para Android (port de código). Última release: 2.0.0. Necesita tu propia copia del juego.",
};
