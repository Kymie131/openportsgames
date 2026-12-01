import type { Port } from "@/lib/ports/schema";

export const tombaRecompDsDualScreen: Port = {
  schema: "port",
  id: "tomba-recomp-ds-dual-screen",
  title: "Tomba Recomp DS (Dual Screen)",
  game: "Tomba! 2: The Evil Swine Return",
  developers: ["igawa6"],
  publisher: "Sony Computer Entertainment",
  originalYear: 1999,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.1.0", date: "2026-09-12" },
  sources: ["https://github.com/igawa6/Tomba2RecompDS"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/igawa6/Tomba2RecompDS/releases/download/v0.1.0/Tomba2RecompDS-v0.1.0-arm64-v8a.apk",
      size: "117.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Tomba!%202%20-%20The%20Evil%20Swine%20Return%20(USA).png",
      alt: "Tomba! 2: The Evil Swine Return gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/f/ff/Tomba%21_2_-_The_Evil_Swine_Return_Coverart.png",
    alt: "Tomba! 2: The Evil Swine Return (box art)",
    credit: "Wikipedia",
  },
  summary: "Tomba! 2: The Evil Swine Return is an action-adventure platform video game developed and published by Whoopee Camp for the PlayStation. The game was released in Japan in 1999 and internationally by Sony Computer Entertainment the following year. The game is a sequel to Tomba! and centers on the exploits of the eponymous feral child as he attempts to rescue his friend Tabby from an evil race of anthropomorphic pigs.",
  summaryEs: "Tombi! 2: Contra los cerdiablos, también conocido en inglés como Tomba! 2: The Evil Swine Return en région NTSC, simplemente Tombi! 2 en la región PAL (europea) o トンバ! ザ・ワイルドアドベンチャー en Japón), es un videojuego de acción y aventuras de plataformas, desarrollado por Whoopee Camp y publicado por Sony Computer Entertainment para la videoconsola PlayStation. Salió a la venta en el año 1999 para Japón y Norteamérica, y en el año 2000 para la región PAL. El juego es una secuela de Tombi!",
  notes: "Tomba! 2: The Evil Swine Return (Sony Computer Entertainment, 1999) for Android (static recompilation). Latest release: v0.1.0. Needs your own copy of the game.",
  notesEs: "Tomba! 2: The Evil Swine Return (Sony Computer Entertainment, 1999) para Android (recompilación estática). Última release: v0.1.0. Necesita tu propia copia del juego.",
};
