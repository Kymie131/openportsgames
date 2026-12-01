import type { Port } from "@/lib/ports/schema";

export const techprogabeMeleeX: Port = {
  schema: "port",
  id: "techprogabe-melee-x",
  title: "Super Smash Bros. Melee",
  game: "Super Smash Bros. Melee",
  developers: ["TechProGabe"],
  publisher: "Nintendo",
  originalYear: 2001,
  portType: "source-port",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "4.1", date: "2026-10-06" },
  sources: ["https://github.com/TechProGabe/Melee-X"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo GameCube"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/TechProGabe/Melee-X/releases/download/v4.2/Melee-X-v4.2.zip",
      size: "2.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Super%20Smash%20Bros.%20Melee%20(USA).png",
      alt: "Super Smash Bros. Melee gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20GameCube/Named_Boxarts/Super%20Smash%20Bros.%20Melee%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Super Smash Bros. Melee (box art)",
    credit: "Box art",
  },
  summary: "Super Smash Bros. Melee is a 2001 crossover fighting game developed by HAL Laboratory and published by Nintendo for the GameCube. It is the second installment in the Super Smash Bros. series. It features characters from Nintendo video game franchises such as Mario, The Legend of Zelda, Star Fox, Pokémon, and Donkey Kong among others. The stages and gameplay modes reference or take designs from these franchises as well.",
  summaryEs: "Super Smash Bros. Melee, conocido en Japón como Dairantō Smash Brothers DX , a veces abreviado como SSBM o simplemente Melee, es el segundo título de la serie de juegos de lucha y acción crossover Super Smash Bros. distribuido para la Nintendo GameCube en el 2001 en Japón y los Estados Unidos, y al año siguiente en Europa y Australia. Es el sucesor de Super Smash Bros. para Nintendo 64 de 1999, y el predecesor de Super Smash Bros. Brawl para Wii de 2008. Fue desarrollado por HAL Laboratory, y dirigido por el productor Masahiro Sakurai.",
  notes: "Super Smash Bros. Melee: source port by TechProGabe for Windows. Bring your own copy of the game.",
  notesEs: "Super Smash Bros. Melee: source port de TechProGabe para Windows. Aporta tu propia copia del juego.",
};
