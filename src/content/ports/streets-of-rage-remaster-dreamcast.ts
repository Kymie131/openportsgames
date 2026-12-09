import type { Port } from "@/lib/ports/schema";

export const streetsOfRageRemasterDreamcast: Port = {
  schema: "port",
  id: "streets-of-rage-remaster-dreamcast",
  title: "Streets of Rage Remaster (Dreamcast)",
  game: "Streets of Rage",
  developers: ["richstokes"],
  publisher: "Sega",
  originalYear: 1991,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["dreamcast"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/richstokes/dreamcast-streets-of-rage-remaster"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Sega Mega Drive / Genesis"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/richstokes/dreamcast-streets-of-rage-remaster/HEAD/docs/screenshots/compare-enhanced.png",
      alt: "Streets of Rage port screenshot",
      credit: "richstokes/dreamcast-streets-of-rage-remaster",
    },
    {
      src: "https://raw.githubusercontent.com/richstokes/dreamcast-streets-of-rage-remaster/HEAD/docs/screenshots/compare-original.png",
      alt: "Streets of Rage port screenshot",
      credit: "richstokes/dreamcast-streets-of-rage-remaster",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Boxarts/Streets%20of%20Rage%20(USA).png",
    alt: "Streets of Rage (box art)",
    credit: "Box art",
  },
  summary: "Streets of Rage is a 1991 beat 'em up video game developed and published by Sega for the Sega Genesis. Players control one of three former police officers turned vigilantes who battle a crime syndicate. It establishes many conventions of the Streets of Rage series, such as two-player cooperative play and an acclaimed techno soundtrack from composer Yuzo Koshiro. It was ported for the Game Gear, Sega CD and Master System and has been rereleased as part of various compilations and on download services.",
  summaryEs: "Streets of Rage, conocido en Japón como Bare Knuckle: Ikari no Tekken , es un videojuego de tipo beat 'em up con scroll lateral publicado por Sega en 1991 para la videoconsola Mega Drive/Genesis. Se trata de la primera entrega de la serie de videojuegos Streets of Rage, que fue seguida por Streets of Rage 2 y Streets of Rage 3. El juego también fue convertido para Game Gear, Mega-CD y Master System. En 2007, el juego fue lanzado para la Consola Virtual de Wii en América del Norte y Europa, y en 2009 fue publicado para iOS a través de la App Store.",
  notes: "Streets of Rage (Sega, 1991) running on dreamcast through source port. You need your own copy of the game.",
  notesEs: "Streets of Rage (Sega, 1991) en dreamcast mediante port de código. Necesitas tu propia copia del juego.",
};
