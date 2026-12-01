import type { Port } from "@/lib/ports/schema";

export const voicedrew11Verdite3: Port = {
  schema: "port",
  id: "voicedrew11-verdite3",
  title: "King's Field II",
  game: "King's Field II",
  developers: ["Voicedrew11"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 1995,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-10-18" },
  sources: ["https://github.com/Voicedrew11/verdite3"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  summary: "King's Field II is a 1995 action role-playing game developed and published by FromSoftware for the PlayStation. It is the second entry in the King's Field series and the first one to be released internationally; it was released as simply King's Field as the previous game was never released outside Japan.",
  summaryEs: "King's Field II es un videojuego de acción y aventura publicado por Sony Interactive Entertainment en 1995.",
  downloads: [
    {
      label: "Windows x64",
      url: "https://github.com/Voicedrew11/verdite3/releases/download/v0.3.0/Verdite3-0.3.0-win-x64.zip",
      size: "45.9 MB",
    },
    {
      label: "Windows x64",
      url: "https://github.com/Voicedrew11/verdite3/releases/download/v0.3.0/Verdite3-0.3.0-win-x64-setup.exe",
      size: "33.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/King's%20Field%20II%20(USA).png",
      alt: "King's Field II gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/King's%20Field%20II%20(USA).png",
    alt: "King's Field II (box art)",
    credit: "libretro",
  },
  notes: "King's Field II: source port by Voicedrew11 for Windows. Bring your own copy of the game.",
  notesEs: "King's Field II: source port de Voicedrew11 para Windows. Aporta tu propia copia del juego.",
};
