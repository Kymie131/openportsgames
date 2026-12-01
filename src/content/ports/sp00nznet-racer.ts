import type { Port } from "@/lib/ports/schema";

export const sp00nznetRacer: Port = {
  schema: "port",
  id: "sp00nznet-racer",
  title: "Star Wars Episode I: Racer",
  game: "Star Wars Episode I: Racer",
  developers: ["sp00nznet"],
  publisher: "Lucasfilm Games",
  originalYear: 1999,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.4.0", date: "2026-10-30" },
  sources: ["https://github.com/sp00nznet/racer"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  summary: "Two Engines. One Champion. No Limits.",
  summaryEs: "Star Wars Episode I: Racer es un videojuego de acción y aventura publicado por Lucasfilm en 2018.",
  downloads: [
    {
      label: "Windows x64",
      url: "https://github.com/sp00nznet/racer/releases/download/v0.4.0/Racer-Builds-Installer-windows-x64.exe",
      size: "18.3 MB",
    },
    {
      label: "Windows x64",
      url: "https://github.com/sp00nznet/racer/releases/download/v0.4.0/Racer-Installer-windows-x64.exe",
      size: "18.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/sp00nznet/racer/HEAD/docs/screenshots/hero.gif",
      alt: "Star Wars Episode I: Racer port screenshot",
      credit: "sp00nznet/racer",
    },
    {
      src: "https://raw.githubusercontent.com/sp00nznet/racer/HEAD/docs/screenshots/menu.png",
      alt: "Star Wars Episode I: Racer port screenshot",
      credit: "sp00nznet/racer",
    },
  ],
  cover: {
    src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/808910/header.jpg?t=1741811672",
    alt: "Star Wars Episode I: Racer (Steam header)",
    credit: "Steam",
  },
  notes: "Star Wars Episode I: Racer: static recompilation by sp00nznet for Windows. Bring your own copy of the game.",
  notesEs: "Star Wars Episode I: Racer: recompilación estática de sp00nznet para Windows. Aporta tu propia copia del juego.",
};
