import type { Port } from "@/lib/ports/schema";

export const HybridHeaven: Port = {
  schema: "port",
  id: "hybrid-heaven",
  title: "Hybrid Heaven",
  game: "Hybrid Heaven",
  developers: ["southcitycapture"],
  publisher: "Konami",
  originalYear: 1999,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/southcitycapture/hybridheaven-decomp"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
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
  notes: "Decompilation of Hybrid Heaven (Other).",
  notesEs: "Decompilación de Hybrid Heaven (Other).",
};
