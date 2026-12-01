import type { Port } from "@/lib/ports/schema";

export const donkeyKong64Switch: Port = {
  schema: "port",
  id: "donkey-kong-64-switch",
  title: "Donkey Kong 64 (Switch)",
  game: "Donkey Kong 64",
  developers: ["Trinalord777"],
  publisher: "Rare",
  originalYear: 1999,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch"],
  status: "beta",
  release: { version: "1.1.2", date: "2026-10-11" },
  sources: ["https://github.com/Trinalord777/DK64Recomp-NX"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Switch",
      url: "https://github.com/Trinalord777/DK64Recomp-NX/releases/download/v1.1.2/DK64Recomp-NX-v1.1.2.zip",
      size: "6.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Trinalord777/DK64Recomp-NX/HEAD/docs/screenshots/tag-anywhere.gif",
      alt: "Donkey Kong 64 port screenshot",
      credit: "Trinalord777/DK64Recomp-NX",
    },
    {
      src: "https://raw.githubusercontent.com/Trinalord777/DK64Recomp-NX/HEAD/docs/screenshots/caves.jpg",
      alt: "Donkey Kong 64 port screenshot",
      credit: "Trinalord777/DK64Recomp-NX",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/ae/DonkeyKong64CoverArt.jpg",
    alt: "Donkey Kong 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Donkey Kong 64 is a 1999 platform game developed by Rare and published by Nintendo for the Nintendo 64. It is the first Donkey Kong game to feature 3D gameplay. As the gorilla Donkey Kong, the player explores themed levels to collect items and rescue his family members from the crocodile King K. Rool. The player completes minigames and puzzles as five playable Kong characters—each with their own special abilities—to receive bananas and other collectibles. In multiplayer modes, up to four players can compete in deathmatch and last man standing games.",
  summaryEs: "Donkey Kong 64 es un videojuego de plataformas de 1999 desarrollado por Rare y publicado por Nintendo para Nintendo 64. Es el primer juego en 3D de la serie Donkey Kong. Como el gorila Donkey Kong, se explora niveles temáticos para recolectar artículos y rescatar a sus amigos secuestrados por el rey K. Rool. El jugador completa minijuegos y rompecabezas como cinco personajes Kong jugables, cada uno con sus propias habilidades especiales, para recibir plátanos y otros objetos coleccionables.",
  notes: "Donkey Kong 64 (Rare, 1999) running on Nintendo Switch through static recompilation. Latest release: v1.1.2. You need your own copy of the game.",
  notesEs: "Donkey Kong 64 (Rare, 1999) en Nintendo Switch mediante recompilación estática. Última release: v1.1.2. Necesitas tu propia copia del juego.",
};
