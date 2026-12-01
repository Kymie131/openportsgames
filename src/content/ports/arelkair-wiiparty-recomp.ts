import type { Port } from "@/lib/ports/schema";

export const arelkairWiipartyRecomp: Port = {
  schema: "port",
  id: "arelkair-wiiparty-recomp",
  title: "Wii Party",
  game: "Wii Party",
  developers: ["arelkair"],
  publisher: "Nintendo",
  originalYear: 2010,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.18-alpha", date: "2026-10-22" },
  sources: ["https://github.com/arelkair/wiiparty-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Wii"],
  summary: "Wii Party is a 2010 party video game developed by NDcube and published by Nintendo for the Wii. The game heavily borrows gameplay elements from the Mario Party series. It is also the first game in the Wii series that Shigeru Miyamoto did not produce. The game was released in Japan on July 8, 2010, in North America on October 3, 2010, in Australia on October 7, 2010, and in Europe on October 8, 2010. Wii Party was revealed by Satoru Iwata in a Financial Results Briefing on May 7, 2010. It received mixed reviews from critics and sold 9.35 million copies worldwide as of September 2021.",
  summaryEs: "Wii Party es un videojuego party desarrollado y distribuido por Nintendo para la consola de videojuegos Wii. Contiene bastantes elementos del sistema de juego de la serie Mario Party, otra franquicia de Nintendo. Asimismo, es el único videojuego de la serie Wii que Shigeru Miyamoto no produjo.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/arelkair/wiiparty-recomp/releases/download/v0.1.19-alpha/wiipartyrecomp-offline-windows.zip",
      size: "176.2 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/arelkair/wiiparty-recomp/releases/download/v0.1.19-alpha/wiipartyrecomp-launcher.exe",
      size: "4.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Wii%20Party%20(USA).png",
      alt: "Wii Party gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Wii-Console.png/960px-Wii-Console.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    alt: "Wii Party (box art)",
    credit: "Wikipedia",
  },
  notes: "Wii Party: static recompilation by arelkair for Windows. Bring your own copy of the game.",
  notesEs: "Wii Party: recompilación estática de arelkair para Windows. Aporta tu propia copia del juego.",
};
