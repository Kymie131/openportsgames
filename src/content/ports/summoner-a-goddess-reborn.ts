import type { Port } from "@/lib/ports/schema";

export const SummonerAGoddessReborn: Port = {
  schema: "port",
  id: "summoner-a-goddess-reborn",
  title: "Summoner: A Goddess Reborn",  game: "Summoner: A Goddess Reborn",
  developers: ["Charlese2"],  publisher: "THQ",  originalYear: 2003,
  portType: "decompilation",  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Charlese2/sgr"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Summoner%20-%20A%20Goddess%20Reborn%20(USA).png",
      alt: "Summoner: A Goddess Reborn gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/80/Summoner_2_Coverart.png",
    alt: "Summoner: A Goddess Reborn (box art)",
    credit: "Wikipedia",
  },  summary: "Summoner: A Goddess Reborn is a 2003 action role-playing game developed by Volition and published by THQ for the GameCube. Maia, the summoner, fights to stop the empire of Orenia and restore balance to Medeva.",  summaryEs: "Summoner: A Goddess Reborn es un juego de rol y acción de 2003 desarrollado por Volition y publicado por THQ para GameCube. Maia, la invocadora, lucha para detener el imperio de Orenia y restaurar el equilibrio en Medeva.",  notes: "Decompilation of Summoner: A Goddess Reborn (Other).",
  notesEs: "Decompilación de Summoner: A Goddess Reborn (Other).",
};
