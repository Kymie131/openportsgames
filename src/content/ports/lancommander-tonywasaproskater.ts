import type { Port } from "@/lib/ports/schema";

export const lancommanderTonywasaproskater: Port = {
  schema: "port",
  id: "lancommander-tonywasaproskater",
  title: "Tony Hawk's Pro Skater (Tony Was A Pro Skater)",
  game: "Tony Hawk's Pro Skater",
  developers: ["LANCommander"],
  publisher: "Activision",
  originalYear: 1999,
  portType: "decompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "1.3.0", date: "2026-10-22" },
  sources: ["https://github.com/LANCommander/TonyWasAProSkater"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Linux x64",
      url: "https://github.com/LANCommander/TonyWasAProSkater/releases/download/v1.4.0/thps-linux-x64-1.4.0.tar.gz",
      size: "610 KB",
    },
    {
      label: "Linux x86",
      url: "https://github.com/LANCommander/TonyWasAProSkater/releases/download/v1.4.0/thps-linux-x86-1.4.0.tar.gz",
      size: "599 KB",
    },
    {
      label: "Windows x86",
      url: "https://github.com/LANCommander/TonyWasAProSkater/releases/download/v1.4.0/thps-windows-x86-1.4.0.zip",
      size: "1.6 MB",
    },
    {
      label: "Windows x64",
      url: "https://github.com/LANCommander/TonyWasAProSkater/releases/download/v1.4.0/thps-windows-x64-1.4.0.zip",
      size: "1.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Tony%20Hawk's%20Pro%20Skater%20(USA).png",
      alt: "Tony Hawk's Pro Skater gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Tony%20Hawk's%20Pro%20Skater%20(Japan).png",
    alt: "Tony Hawk's Pro Skater (box art)",
    credit: "Box art",
  },
  summary: "Tony Hawk's Pro Skater, released as Tony Hawk's Skateboarding in the United Kingdom, Australia, New Zealand, and parts of Europe, is a 1999 skateboarding video game developed by Neversoft and published by Activision. It is the first installment in the Tony Hawk's series. It was released for the PlayStation on September 29, 1999 and was later ported to the Nintendo 64, Game Boy Color, Dreamcast, and N-Gage.",
  summaryEs: "Tony Hawk's Pro Skater, distribuido como Tony Hawk's Skateboarding en el Reino Unido, Australia, Nueva Zelanda y partes de Europa, es un videojuego de skateboarding desarrollado por Neversoft y publicado por Activision. Su lanzamiento original tuvo lugar en la consola PlayStation el 29 de septiembre de 1999, aunque su éxito comercial propició adaptaciones posteriores para Nintendo 64, Game Boy Color, Dreamcast e incluso la plataforma portátil N-Gage.",
  notes: "Tony Hawk's Pro Skater: decompilation by LANCommander for Windows, Linux. Bring your own copy of the game.",
  notesEs: "Tony Hawk's Pro Skater: decompilación de LANCommander para Windows, Linux. Aporta tu propia copia del juego.",
};
