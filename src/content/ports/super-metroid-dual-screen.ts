import type { Port } from "@/lib/ports/schema";

export const superMetroidDualScreen: Port = {
  schema: "port",
  id: "super-metroid-dual-screen",
  title: "Super Metroid (Dual Screen)",
  game: "Super Metroid",
  developers: ["Raekwon1603"],
  publisher: "Nintendo",
  originalYear: 1994,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/Raekwon1603/super_metroid-android"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Raekwon1603/super_metroid-android/HEAD/docs/screenshots/main-gameplay-hud-hidden.png",
      alt: "Super Metroid port screenshot",
      credit: "Raekwon1603/super_metroid-android",
    },
    {
      src: "https://raw.githubusercontent.com/Raekwon1603/super_metroid-android/HEAD/docs/screenshots/main-gameplay.png",
      alt: "Super Metroid port screenshot",
      credit: "Raekwon1603/super_metroid-android",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e4/Smetroidbox.jpg",
    alt: "Super Metroid (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Metroid is a 1994 action-adventure game developed by Nintendo and Intelligent Systems and published by Nintendo for the Super Nintendo Entertainment System (SNES). It is the third Metroid game, following the Game Boy game Metroid II: Return of Samus (1991). The player controls bounty hunter Samus Aran, who travels to the planet Zebes to retrieve an infant Metroid creature stolen by the Space Pirate leader Ridley.",
  summaryEs: "Super Metroid (también conocido como 'Metroid 3') es un juego de acción y aventuras desarrollado y publicado por Nintendo para la Super Nintendo Entertainment System en 1994. Es la tercera entrega de la serie Metroid, siguiendo los eventos del juego de Game Boy, Metroid II: Return of Samus (1991). Los jugadores controlan a la cazarrecompensas Samus Aran, que viaja al planeta Zebes para recuperar una criatura Metroid infantil robada por el líder de los Piratas Espaciales, Ridley.",
  notes: "Super Metroid (Nintendo, 1994) for Android (source port). Latest release: v1.2. Needs your own copy of the game (Super Metroid (Japan, USA) (En, Ja).sfc).",
  notesEs: "Super Metroid (Nintendo, 1994) para Android (port de código). Última release: v1.2. Necesita tu propia copia del juego.",
};
