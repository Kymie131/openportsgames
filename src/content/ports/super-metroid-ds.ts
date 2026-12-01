import type { Port } from "@/lib/ports/schema";

export const superMetroidDs: Port = {
  schema: "port",
  id: "super-metroid-ds",
  title: "Super Metroid (DS)",
  game: "Super Metroid",
  developers: ["linuxkafe"],
  publisher: "Nintendo",
  originalYear: 1994,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ds"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/linuxkafe/SuperMetroidDS"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Snaps/Super%20Metroid%20(Europe)%20(En%2CFr%2CDe).png",
      alt: "Super Metroid gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e4/Smetroidbox.jpg",
    alt: "Super Metroid (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Metroid is a 1994 action-adventure game developed by Nintendo and Intelligent Systems and published by Nintendo for the Super Nintendo Entertainment System (SNES). It is the third Metroid game, following the Game Boy game Metroid II: Return of Samus (1991). The player controls bounty hunter Samus Aran, who travels to the planet Zebes to retrieve an infant Metroid creature stolen by the Space Pirate leader Ridley.",
  summaryEs: "Super Metroid (también conocido como 'Metroid 3') es un juego de acción y aventuras desarrollado y publicado por Nintendo para la Super Nintendo Entertainment System en 1994. Es la tercera entrega de la serie Metroid, siguiendo los eventos del juego de Game Boy, Metroid II: Return of Samus (1991). Los jugadores controlan a la cazarrecompensas Samus Aran, que viaja al planeta Zebes para recuperar una criatura Metroid infantil robada por el líder de los Piratas Espaciales, Ridley.",
  notes: "Super Metroid (Nintendo, 1994) running on Nintendo DS through static recompilation. You need your own copy of the game.",
  notesEs: "Super Metroid (Nintendo, 1994) en Nintendo DS mediante recompilación estática. Necesitas tu propia copia del juego.",
};
