import type { Port } from "@/lib/ports/schema";

export const nightfirePc: Port = {
  schema: "port",
  id: "nightfire-pc",
  title: "007: Nightfire",
  game: "007: Nightfire",
  developers: ["YodaMMM"],
  publisher: "Electronic Arts",
  originalYear: 2002,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.20", date: "2026-10-24" },
  sources: ["https://github.com/YodaMMM/NightfirePort"],
  license: { spdx: "ISC" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-25",
  originalSystems: ["PlayStation 2"],
  summary: "007: Nightfire is a 2002 first-person shooter developed by Eurocom and published by Electronic Arts, featuring James Bond in a original spy story.",
  summaryEs: "007: Nightfire es un shooter en primera persona de 2002 desarrollado por Eurocom y publicado por Electronic Arts, con James Bond en una historia de espionaje original.",  downloads: [
    {
      label: "Windows",
      url: "https://github.com/YodaMMM/NightfirePort/releases/download/v0.1.37/NightfirePort.exe",
      size: "15.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/007%20-%20Nightfire%20(USA).png",
      alt: "007: Nightfire gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/007%20-%20Nightfire%20(USA).png",
    alt: "007: Nightfire (box art)",
    credit: "libretro",
  },
  notes: "007: Nightfire (PC): native source-port of 007: Nightfire for windows. Bring your own copy of the game.",
  notesEs: "007: Nightfire (PC): port nativo de 007: Nightfire para windows. Aporta tu propia copia del juego.",
};
