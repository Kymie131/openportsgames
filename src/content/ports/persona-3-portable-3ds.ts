import type { Port } from "@/lib/ports/schema";

export const persona3Portable3ds: Port = {
  schema: "port",
  id: "persona-3-portable-3ds",
  title: "Persona 3 Portable (3DS)",
  game: "Persona 3 Portable",
  developers: ["endercodezz"],
  publisher: "Atlus",
  originalYear: 2010,
  portType: "source-port",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["3ds"],
  status: "beta",
  release: { version: "0.3.3", date: "2026-11-05" },
  sources: ["https://github.com/endercodezz/P3P3DS"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation Portable"],
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/endercodezz/P3P3DS/releases/download/v0.3.3/P3P3DS-Builder-0.3.3-linux.tar.gz",
      size: "2.9 MB",
    },
    {
      label: "3ds",
      url: "https://github.com/endercodezz/P3P3DS/releases/download/v0.3.3/P3P3DS-Builder-0.3.3.zip",
      size: "2.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Snaps/Persona%203%20Portable%20(Japan).png",
      alt: "Persona 3 Portable gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://cdn.cloudflare.steamstatic.com/steam/apps/1809700/header.jpg",
    alt: "Persona 3 Portable (cover art)",
    credit: "Steam",
  },
  summary: "Persona 3, released outside Japan as Shin Megami Tensei: Persona 3, is a 2006 role-playing video game developed by Atlus. It is the fourth main installment in the Persona series. It was originally released for the PlayStation 2 in Japan in 2006 and in North America in 2007. It has received several enhanced re-releases and ports: Persona 3 FES, an extended version featuring a new playable epilogue and other changes, was released for the PlayStation 2 in Japan in 2007 and worldwide in 2008.",
  summaryEs: "Persona 3 Portable es un videojuego de rol en 2009.",
  notes: "Persona 3 Portable (Atlus, 2010) running on Nintendo 3DS through source port. Latest release: v0.3.1. You need your own copy of the game.",
  notesEs: "Persona 3 Portable (Atlus, 2010) en Nintendo 3DS mediante port de código. Última release: v0.3.1. Necesitas tu propia copia del juego.",
};
