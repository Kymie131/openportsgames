import type { Port } from "@/lib/ports/schema";

export const jakAndDaxterThePrecursorLegacyApple: Port = {
  schema: "port",
  id: "jak-and-daxter-the-precursor-legacy-apple",
  title: "Jak and Daxter: The Precursor Legacy (Apple)",
  game: "Jak and Daxter: The Precursor Legacy",
  developers: ["chrissotraidis"],
  publisher: "Naughty Dog",
  originalYear: 2001,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ios","macos"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/chrissotraidis/ottsel"],
  license: { spdx: "ISC" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Jak%20and%20Daxter%20-%20The%20Precursor%20Legacy%20(USA)%20(En%2CFr%2CDe%2CEs%2CIt).png",
      alt: "Jak and Daxter: The Precursor Legacy gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/b6/Jak_and_Daxter_-_The_Precursor_Legacy_Coverart.png",
    alt: "Jak and Daxter: The Precursor Legacy (box art)",
    credit: "Wikipedia",
  },
  summary: "Jak and Daxter: The Precursor Legacy is a 2001 platform video game developed by Naughty Dog and published by Sony Computer Entertainment for the PlayStation 2 (PS2). The player controls Jak, who sets out to reverse the transformation of his friend Daxter into an \"ottsel\", a fictional hybrid of an otter and a weasel. This quest eventually turns into an effort to stop a rogue sage from corrupting the world. The game takes place in a cohesive and non-linear world, allowing the player to freely explore interconnected areas.",
  summaryEs: "Jak and Daxter: El legado de los Precursores es un videojuego de plataformas desarrollado por Naughty Dog y publicado por Sony Computer Entertainment para la PlayStation 2 el 4 de diciembre de 2001, como el primer juego de la serie Jak and Daxter. El juego sigue a los protagonistas, un joven adolescente llamado Jak, mientras intenta ayudar a su amigo Daxter después de que se transforma en un \"ottsel\", un híbrido ficticio de una nutria y una comadreja.",
  notes: "Jak and Daxter: The Precursor Legacy (Naughty Dog, 2001) running on iPhone and iPad and macOS through decompilation. Latest release: v0.1.0. You need your own copy of the game.",
  notesEs: "Jak and Daxter: The Precursor Legacy (Naughty Dog, 2001) en iPhone and iPad and macOS mediante decompilación. Última release: v0.1.0. Necesitas tu propia copia del juego.",
};
