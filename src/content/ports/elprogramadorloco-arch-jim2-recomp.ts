import type { Port } from "@/lib/ports/schema";

export const elprogramadorlocoArchJim2Recomp: Port = {
  schema: "port",
  id: "elprogramadorloco-arch-jim2-recomp",
  title: "Earthworm Jim 2 (Earthworm Jim 2 Recompiled)",
  game: "Earthworm Jim 2",
  developers: ["elprogramadorloco-arch"],
  publisher: "Virgin Interactive",
  originalYear: 1995,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2", date: "2026-10-03" },
  sources: ["https://github.com/elprogramadorloco-arch/jim2-recomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  summary: "Earthworm Jim 2 is a 1995 run and gun video game developed by Shiny Entertainment and published by Playmates Interactive Entertainment. It is the sequel to Earthworm Jim, the second game in the Earthworm Jim series. It was released in late 1995 and early 1996 depending on the region and video game console, initially for the Sega Genesis and Super Nintendo Entertainment System, before being ported to other platforms.",
  summaryEs: "Earthworm Jim 2 es un videojuego de plataformas cuyo protagonista en un gusano de tierra llamado Jim, que va enfundando en un traje espacial. Se trata de una secuela del juego original Earthworm Jim, y el último trabajo de la serie donde intervinieron los creadores originales del personaje: Doug TenNapel, David Perry y la compañía Shiny Entertainment. Fue lanzado a finales del año 1995 Inicialmente fue lanzado para Mega Drive y Super Nintendo, y posteriormente pasó a otras videoconsolas.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/elprogramadorloco-arch/jim2-recomp/releases/download/v0.2/EarthwormJim2Recomp-update.zip",
      size: "38 KB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Earthworm%20Jim%202%20(Europe).png",
      alt: "Earthworm Jim 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/38490/header.jpg?t=1762282852",
    alt: "Earthworm Jim 2 (Steam header)",
    credit: "Steam",
  },
  notes: "Earthworm Jim 2: static recompilation by elprogramadorloco-arch for Windows. Bring your own copy of the game.",
  notesEs: "Earthworm Jim 2: recompilación estática de elprogramadorloco-arch para Windows. Aporta tu propia copia del juego.",
};
