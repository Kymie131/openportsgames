import type { Port } from "@/lib/ports/schema";

export const marioKart64Xbox: Port = {
  schema: "port",
  id: "mario-kart-64-xbox",
  title: "Mario Kart 64 (Xbox)",
  game: "Mario Kart 64",
  developers: ["Team-Resurgent"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "decompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["xbox"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Team-Resurgent/Mario-Kart-64-X"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Team-Resurgent/Mario-Kart-64-X/HEAD/media/screenshot1.png",
      alt: "Mario Kart 64 port screenshot",
      credit: "Team-Resurgent/Mario-Kart-64-X",
    },
    {
      src: "https://raw.githubusercontent.com/Team-Resurgent/Mario-Kart-64-X/HEAD/media/screenshot2.png",
      alt: "Mario Kart 64 port screenshot",
      credit: "Team-Resurgent/Mario-Kart-64-X",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a1/Mario_Kart_64.jpg",
    alt: "Mario Kart 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Mario Kart 64 is a 1996 kart racing game for the Nintendo 64 (N64). Developed and published by Nintendo, it is the second installment in the Mario Kart series after 1992's Super Mario Kart. The game retains the gameplay of its predecessor: the player, controlling a Mario franchise character, races opponents around tracks based on locales from the Super Mario platform games. Tracks contain obstacles to slow the player down and item boxes which give the player power-ups to aid in their progress.",
  summaryEs: "Mario Kart 64 es un videojuego de carreras para la Nintendo 64 (N64). Desarrollado y publicado por Nintendo, es la segunda entrega de la serie Mario Kart tras Super Mario Kart de 1992. Conserva la mecánica de su predecesor: el jugador, que controla a un personaje de la franquicia Mario, compite contra sus rivales en circuitos basados en escenarios de los plataformas de Super Mario. Contienen obstáculos para frenarlo y cajas de objetos que le proporcionan potenciadores para ayudarle a avanzar.",
  notes: "Mario Kart 64 (Nintendo, 1996) running on xbox through decompilation. You need your own copy of the game.",
  notesEs: "Mario Kart 64 (Nintendo, 1996) en xbox mediante decompilación. Necesitas tu propia copia del juego.",
};
