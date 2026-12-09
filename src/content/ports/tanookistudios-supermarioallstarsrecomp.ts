import type { Port } from "@/lib/ports/schema";

export const tanookistudiosSupermarioallstarsrecomp: Port = {
  schema: "port",
  id: "tanookistudios-supermarioallstarsrecomp",
  title: "Super Mario All-Stars (SuperMarioAllStarsRecomp)",
  game: "Super Mario All-Stars",
  developers: ["TanookiStudios"],
  publisher: "Nintendo",
  originalYear: 1993,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-10-21" },
  sources: ["https://github.com/TanookiStudios/SuperMarioAllStarsRecomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Super Nintendo"],
  summary: "Super Mario All-Stars is a 1993 platform game compilation developed and published by Nintendo for the Super Nintendo Entertainment System (SNES). It contains remakes of four Super Mario games released for the Nintendo Entertainment System (NES) and the Famicom Disk System: Super Mario Bros. (1985), Super Mario Bros.: The Lost Levels, Super Mario Bros. 2 (1988), and Super Mario Bros. 3 (1988). As in the original games, players control the Italian plumber Mario and his brother Luigi through themed worlds, collecting power-ups, avoiding obstacles, and finding secrets.",
  summaryEs: "Super Mario All-Stars es una compilación de videojuegos de plataformas para Super Nintendo Entertainment System (SNES). Contiene remakes de cuatro juegos de Super Mario lanzados por Nintendo para la Nintendo Entertainment System (NES) y Famicom Disk System: Super Mario Bros. (1985), Super Mario Bros.: The Lost Levels (1986), Super Mario Bros. 2 (1988) y Super Mario Bros. 3 (1988). Al igual que en los originales, los usuarios controlan al fontanero italiano Mario y a su hermano Luigi a través de mundos temáticos, recogen potenciadores, evitan obstáculos y descubren secretos.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/TanookiStudios/SuperMarioAllStarsRecomp/releases/download/v0.2.0/SuperMarioAllStars-Windows.zip",
      size: "11.1 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/TanookiStudios/SuperMarioAllStarsRecomp/releases/download/v0.2.0/SuperMarioAllStars-Mac.zip",
      size: "8.7 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/TanookiStudios/SuperMarioAllStarsRecomp/releases/download/v0.2.0/SuperMarioAllStars-Linux.tar.gz",
      size: "6.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/TanookiStudios/SuperMarioAllStarsRecomp/HEAD/docs/screenshots/gameplay-1.png",
      alt: "Super Mario All-Stars port screenshot",
      credit: "TanookiStudios/SuperMarioAllStarsRecomp",
    },
    {
      src: "https://raw.githubusercontent.com/TanookiStudios/SuperMarioAllStarsRecomp/HEAD/docs/screenshots/gameplay-2.png",
      alt: "Super Mario All-Stars port screenshot",
      credit: "TanookiStudios/SuperMarioAllStarsRecomp",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/Super%20Mario%20All-Stars%20(USA).png",
    alt: "Super Mario All-Stars (box art)",
    credit: "libretro",
  },
  notes: "Super Mario All-Stars: static recompilation by TanookiStudios for Windows, Linux, macOS. Bring your own copy of the game.",
  notesEs: "Super Mario All-Stars: recompilación estática de TanookiStudios para Windows, Linux, macOS. Aporta tu propia copia del juego.",
};
