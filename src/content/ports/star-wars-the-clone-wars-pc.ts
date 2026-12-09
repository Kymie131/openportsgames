import type { Port } from "@/lib/ports/schema";

export const starWarsTheCloneWarsPc: Port = {
  schema: "port",
  id: "star-wars-the-clone-wars-pc",
  title: "Star Wars: The Clone Wars (PC)",
  game: "Star Wars: The Clone Wars",
  developers: ["GTTeancum"],
  publisher: "LucasArts",
  originalYear: 2002,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.9.1b", date: "2026-11-02" },
  sources: ["https://github.com/GTTeancum/StarWars-CloneWars-PC"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  summary: "Star Wars: The Clone Wars is a 2002 action game set in the Star Wars universe, developed by Pandemic Studios and published by LucasArts for GameCube, PlayStation 2 and Xbox. Additionally, the game can be purchased from the Xbox digital store and played on Xbox One and Xbox Series consoles through the Xbox backwards compatibility program.",
  summaryEs: "Star Wars: The Clone Wars puede referirse a:",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/GTTeancum/StarWars-CloneWars-PC/releases/download/v0.9.1b/CloneWars-PC.zip",
      size: "8.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/GTTeancum/StarWars-CloneWars-PC/HEAD/docs/screenshots/gameplay-4x3.jpg",
      alt: "Star Wars: The Clone Wars port screenshot",
      credit: "GTTeancum/StarWars-CloneWars-PC",
    },
    {
      src: "https://raw.githubusercontent.com/GTTeancum/StarWars-CloneWars-PC/HEAD/docs/screenshots/cutscene-1080p.jpg",
      alt: "Star Wars: The Clone Wars port screenshot",
      credit: "GTTeancum/StarWars-CloneWars-PC",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Boxarts/Star%20Wars%20-%20The%20Clone%20Wars%20(USA).png",
    alt: "Star Wars: The Clone Wars (box art)",
    credit: "libretro",
  },
  notes: "Star Wars: The Clone Wars (LucasArts, 2002) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Star Wars: The Clone Wars (LucasArts, 2002) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
