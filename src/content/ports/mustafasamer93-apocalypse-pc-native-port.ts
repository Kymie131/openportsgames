import type { Port } from "@/lib/ports/schema";

export const mustafasamer93ApocalypsePcNativePort: Port = {
  schema: "port",
  id: "mustafasamer93-apocalypse-pc-native-port",
  title: "Apocalypse (Project Repocalypse)",
  game: "Apocalypse",
  developers: ["MustafaSamer93"],
  publisher: "Activision",
  originalYear: 1998,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0", date: "2026-10-13" },
  sources: ["https://github.com/MustafaSamer93/Apocalypse-PC-Native-Port"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/MustafaSamer93/Apocalypse-PC-Native-Port/releases/download/v1.0/Repocalypse-v1.0-win64.zip",
      size: "6.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Apocalypse%20(USA).png",
      alt: "Apocalypse gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Apocalypse%20(Europe).png",
    alt: "Apocalypse (box art)",
    credit: "Box art",
  },
  summary: "Apocalypse is a third-person shooter platform video game released for the PlayStation, developed by Neversoft Entertainment and published by Activision in 1998. It features actor Bruce Willis, who provides the likeness and voice for the main character, Trey Kincaid.",
  summaryEs: "Apocalypse es un videojuego de disparos en 1998.",
  notes: "Apocalypse: source port by MustafaSamer93 for Windows. Bring your own copy of the game.",
  notesEs: "Apocalypse: source port de MustafaSamer93 para Windows. Aporta tu propia copia del juego.",
};
