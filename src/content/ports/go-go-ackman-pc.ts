import type { Port } from "@/lib/ports/schema";

export const goGoAckmanPc: Port = {
  schema: "port",
  id: "go-go-ackman-pc",
  title: "Go Go Ackman (PC)",
  game: "Go Go Ackman",
  developers: ["catmidori"],
  publisher: "Banpresto",
  originalYear: 1994,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0", date: "2026-10-15" },
  sources: ["https://github.com/catmidori/gogoackman1recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  summary: "Go Go Ackman is a platform game published by Banpresto in 1994.",
  summaryEs: "Go Go Ackman es un videojuego de plataformas publicado por Banpresto en 1994.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/catmidori/gogoackman1recomp/releases/download/v1.0/GoGoAckmanRecompiled-1.0-Windows-x86-64.zip",
      size: "4.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Snaps/Go%20Go%20Ackman%20(Japan).png",
      alt: "Go Go Ackman gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Super%20Nintendo%20Entertainment%20System/Named_Boxarts/Go%20Go%20Ackman%20(Japan).png",
    alt: "Go Go Ackman (box art)",
    credit: "libretro",
  },
  notes: "Go Go Ackman (Banpresto, 1994) running on Windows through static recompilation. Latest release: v1.0. You need your own copy of the game.",
  notesEs: "Go Go Ackman (Banpresto, 1994) en Windows mediante recompilación estática. Última release: v1.0. Necesitas tu propia copia del juego.",
};
