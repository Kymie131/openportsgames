import type { Port } from "@/lib/ports/schema";

export const hero88goMeleeUnlocked: Port = {
  schema: "port",
  id: "hero88go-melee-unlocked",
  title: "Super Smash Bros. Melee (Melee Unlocked)",
  game: "Super Smash Bros. Melee",
  developers: ["Hero88go"],
  publisher: "Nintendo",
  originalYear: 2001,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.9.17", date: "2026-10-22" },
  sources: ["https://github.com/Hero88go/melee-unlocked"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo GameCube"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Hero88go/melee-unlocked/releases/download/v0.9.113/MeleeUnlocked-0.9.113-win64.zip",
      size: "431.6 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/Hero88go/melee-unlocked/releases/download/v0.9.113/MeleeUnlocked-0.9.113-compat-win64.zip",
      size: "75.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Hero88go/melee-unlocked/HEAD/docs/screenshots/gameplay-fountain.jpg",
      alt: "Super Smash Bros. Melee port screenshot",
      credit: "Hero88go/melee-unlocked",
    },
    {
      src: "https://raw.githubusercontent.com/Hero88go/melee-unlocked/HEAD/docs/screenshots/gameplay-jungle-japes.jpg",
      alt: "Super Smash Bros. Melee port screenshot",
      credit: "Hero88go/melee-unlocked",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Super%20Smash%20Bros.%20Melee%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Super Smash Bros. Melee (box art)",
    credit: "Box art",
  },
  summary: "Super Smash Bros. Melee is a 2001 crossover fighting game developed by HAL Laboratory and published by Nintendo for the GameCube. It is the second installment in the Super Smash Bros. series. It features characters from Nintendo video game franchises such as Mario, The Legend of Zelda, Star Fox, Pokémon, and Donkey Kong among others. The stages and gameplay modes reference or take designs from these franchises as well.",
  summaryEs: "Super Smash Bros. Melee, conocido en Japón como Dairantō Smash Brothers DX , a veces abreviado como SSBM o simplemente Melee, es el segundo título de la serie de juegos de lucha y acción crossover Super Smash Bros. distribuido para la Nintendo GameCube en el 2001 en Japón y los Estados Unidos, y al año siguiente en Europa y Australia. Es el sucesor de Super Smash Bros. para Nintendo 64 de 1999, y el predecesor de Super Smash Bros. Brawl para Wii de 2008. Fue desarrollado por HAL Laboratory, y dirigido por el productor Masahiro Sakurai.",
  notes: "Super Smash Bros. Melee: static recompilation by Hero88go for Windows. Bring your own copy of the game.",
  notesEs: "Super Smash Bros. Melee: recompilación estática de Hero88go para Windows. Aporta tu propia copia del juego.",
};
