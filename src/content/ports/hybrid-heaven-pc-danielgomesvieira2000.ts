import type { Port } from "@/lib/ports/schema";

export const hybridHeavenPcDanielgomesvieira2000: Port = {
  schema: "port",
  id: "hybrid-heaven-pc-danielgomesvieira2000",
  title: "Hybrid Heaven (PC, danielgomesvieira2000)",
  game: "Hybrid Heaven",
  developers: ["danielgomesvieira2000"],
  publisher: "Konami",
  originalYear: 1999,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-09-19" },
  sources: ["https://github.com/danielgomesvieira2000/hybrid-heaven-recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/danielgomesvieira2000/hybrid-heaven-recomp/releases/download/v0.2.0/hybrid-heaven-recomp-0.2.0-windows-x64.zip",
      size: "18.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Hybrid%20Heaven%20(USA).png",
      alt: "Hybrid Heaven gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/db/Hybridheaven.jpg",
    alt: "Hybrid Heaven (box art)",
    credit: "Wikipedia",
  },
  summary: "Hybrid Heaven is a 1999 action role playing game developed by Konami Computer Entertainment Osaka and published by Konami for Nintendo 64. This game is most notable for its peculiar mix of genres: it has aspects of both role-playing video games and action-adventure games. It is also one of the few Nintendo 64 titles to support a widescreen mode.",
  summaryEs: "Hybrid Heaven es un videojuego desarrollado por Konami Computer Entertainment Osaka y lanzado para la Nintendo 64 en 1999. El juego es una notable mezcla de diferentes géneros siendo sus principales dos géneros como el rol y los juegos de aventura de acción. Los diseñadores tenían la esperanza de crear una nueva mecánica de un sistema de batallas RPG. Es también uno de los pocos títulos de Nintendo 64 que tiene soporte en formato widescreen.",
  notes: "Hybrid Heaven (Konami, 1999) running on Windows through static recompilation. Latest release: v0.2.0. You need your own copy of the game.",
  notesEs: "Hybrid Heaven (Konami, 1999) en Windows mediante recompilación estática. Última release: v0.2.0. Necesitas tu propia copia del juego.",
};
