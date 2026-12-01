import type { Port } from "@/lib/ports/schema";

export const hybridHeavenRecomp: Port = {
  schema: "port",
  id: "hybrid-heaven-recomp",
  title: "Hybrid Heaven (PC)",
  game: "Hybrid Heaven",
  developers: ["hunkstalker"],
  publisher: "Konami",
  originalYear: 1999,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux"],
  status: "alpha",
  release: { version: "0.7.3", date: "2026-10-05" },
  sources: ["https://github.com/hunkstalker/hybrid-heaven-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  aiDisclosure: {"source":"https://github.com/hunkstalker/hybrid-heaven-recomp","quote":"Unofficial AI native PC port of Hybrid Heaven"},
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/hunkstalker/hybrid-heaven-recomp/releases/download/v0.7.3/HybridHeavenRecomp-Windows.zip",
      size: "18.9 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/hunkstalker/hybrid-heaven-recomp/releases/download/v0.7.3/HybridHeavenRecomp-Linux.tar.gz",
      size: "11.3 MB",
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
  notes: "Unofficial AI native PC port of Hybrid Heaven (Nintendo 64, 1999) via static recompilation with N64Recomp, RT64 and N64ModernRuntime, featuring a purist UI. Windows, Linux and Steam Deck. Early phase. Latest release: v0.7.3.",
  notesEs: "Port nativo a PC no oficial y hecho con IA de Hybrid Heaven (Nintendo 64, 1999) mediante recompilación estática con N64Recomp, RT64 y N64ModernRuntime, con interfaz purista. Windows, Linux y Steam Deck. Fase temprana. Última release: v0.7.3.",
};
