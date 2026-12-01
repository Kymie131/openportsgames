import type { Port } from "@/lib/ports/schema";

export const harvestMoon64Android: Port = {
  schema: "port",
  id: "harvest-moon-64-android",
  title: "Harvest Moon 64 (Android)",
  game: "Harvest Moon 64",
  developers: ["igawa6"],
  publisher: "Natsume",
  originalYear: 1999,
  portType: "recompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "alpha",
  release: { version: "0.2.0", date: "2026-08-07" },
  sources: ["https://github.com/igawa6/HarvestMoon64Recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["harvest-moon-64-recomp"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/igawa6/HarvestMoon64Recomp/releases/download/v0.2.0/hm64recomp-android-0.2.0.apk",
      size: "6.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Harvest%20Moon%2064%20(USA).png",
      alt: "Harvest Moon 64 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6a/Harvest_Moon_64_Coverart.png",
    alt: "Harvest Moon 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Harvest Moon 64, released in Japan as Bokujō Monogatari 2 (牧場物語2), is a 1999 farm simulation video game developed by Victor Interactive Software for the Nintendo 64 console. It was published by Victor Interactive in Japan and by Natsume Inc. in North America. It is the third game in the Story of Seasons series.",
  summaryEs: "Harvest Moon 64 es un videojuego de simulación publicado por Winning Entertainment Group en 1999.",
  notes: "Android port of Harvest Moon 64 (Nintendo 64, 1999) made with N64: Recompiled. Bring your own ROM. Latest release: v0.2.0.",
  notesEs: "Port para Android de Harvest Moon 64 (Nintendo 64, 1999) hecho con N64: Recompiled. Aporta tu propia ROM. Última release: v0.2.0.",
};
