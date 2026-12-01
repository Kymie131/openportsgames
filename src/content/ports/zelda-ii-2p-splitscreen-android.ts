import type { Port } from "@/lib/ports/schema";

export const zeldaIi2pSplitscreenAndroid: Port = {
  schema: "port",
  id: "zelda-ii-2p-splitscreen-android",
  title: "Zelda II 2P Splitscreen — Android",
  game: "Zelda II: The Adventure of Link",
  developers: ["doctormajid7-ux"],
  publisher: "Nintendo",
  originalYear: 1987,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/doctormajid7-ux/z2rs-android-2p-splitscreen"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo Entertainment System"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/doctormajid7-ux/z2rs-android-2p-splitscreen/HEAD/screenshots/screenshot-1.jpg",
      alt: "Zelda II: The Adventure of Link port screenshot",
      credit: "doctormajid7-ux/z2rs-android-2p-splitscreen",
    },
    {
      src: "https://raw.githubusercontent.com/doctormajid7-ux/z2rs-android-2p-splitscreen/HEAD/screenshots/screenshot-2.jpg",
      alt: "Zelda II: The Adventure of Link port screenshot",
      credit: "doctormajid7-ux/z2rs-android-2p-splitscreen",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/f/fd/Zelda_II_The_Adventure_of_Link_box.jpg",
    alt: "Zelda II: The Adventure of Link (box art)",
    credit: "Wikipedia",
  },
  summary: "Zelda II: The Adventure of Link is a 1987 action role-playing game developed and published by Nintendo. It is the second installment in the Legend of Zelda series, and was released in Japan for the Famicom Disk System on January 14, 1987, less than a year after the Japanese release and seven months before the North American release of the original The Legend of Zelda. Zelda II was released in North America and the PAL region for the Nintendo Entertainment System in late 1988, almost two years after its initial release in Japan.",
  summaryEs: "Zelda II: The Adventure of Link, conocido en Japón como Link no Bouken y a veces llamado The Legend of Zelda 2, es un videojuego publicado en 1987 para la Nintendo Entertainment System y el segundo de la saga de juegos The Legend of Zelda. Fue relanzado para Game Boy Advance en 2004 bajo la colección Classic NES Series y en 2003 para Nintendo Gamecube en el recopilatorio The Legend of Zelda: Collector's Edition.",
  notes: "Zelda II: The Adventure of Link (Nintendo, 1987) for Android (source port). Latest release: v0.1.0-android. Needs your own copy of the game.",
  notesEs: "Zelda II: The Adventure of Link (Nintendo, 1987) para Android (port de código). Última release: v0.1.0-android. Necesita tu propia copia del juego.",
};
