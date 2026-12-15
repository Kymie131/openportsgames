import type { Port } from "@/lib/ports/schema";

export const yeoldpressAlttpDx: Port = {
  schema: "port",
  id: "yeoldpress-alttp-dx",
  title: "The Legend of Zelda: A Link to the Past",
  game: "The Legend of Zelda: A Link to the Past",
  developers: ["YeOldPress"],
  publisher: "Nintendo",
  originalYear: 1991,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.8.1", date: "2026-11-30" },
  sources: ["https://github.com/YeOldPress/alttp-dx"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Super Nintendo"],
  summary: "The Legend of Zelda: A Link to the Past is a 1991 action-adventure game developed and published by Nintendo for the Super Nintendo Entertainment System (SNES). It is the third game in The Legend of Zelda series, following Zelda II: The Adventure of Link (1987). It was released in Japan in 1991, and in North America and Europe in 1992.",
  summaryEs: "The Legend of Zelda: A Link to the Past, conocido en Japón como Zelda no Densetsu: Kamigami no Triforce , también conocido como Zelda 3 y Zelda III, es un juego de acción y aventuras desarrollado y publicado por Nintendo para la consola Super Nintendo Entertainment System y años después a la Game Boy Advance junto a The Legend of Zelda: Four Swords, siendo lanzado el 3 de diciembre del 2002, siendo la tercera entrega de la saga de videojuegos The Legend of Zelda.",
  notes: "The Legend of Zelda: A Link to the Past: source port by YeOldPress for Windows. Bring your own copy of the game.",
  notesEs: "The Legend of Zelda: A Link to the Past: source port de YeOldPress para Windows. Aporta tu propia copia del juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/YeOldPress/alttp-dx/releases/download/v1.8/alttp-dx-v1.8-windows-x86_64.zip",
      size: "3.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/YeOldPress/alttp-dx/HEAD/docs/screenshots/crt-arcade.png",
      alt: "The Legend of Zelda: A Link to the Past port screenshot",
      credit: "YeOldPress/alttp-dx",
    },
    {
      src: "https://raw.githubusercontent.com/YeOldPress/alttp-dx/HEAD/docs/screenshots/crt-composite.png",
      alt: "The Legend of Zelda: A Link to the Past port screenshot",
      credit: "YeOldPress/alttp-dx",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/21/The_Legend_of_Zelda_A_Link_to_the_Past_SNES_Game_Cover.jpg",
    alt: "The Legend of Zelda: A Link to the Past (box art)",
    credit: "Wikipedia",
  },
};
