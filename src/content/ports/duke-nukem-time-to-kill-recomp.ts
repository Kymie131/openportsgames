import type { Port } from "@/lib/ports/schema";

export const dukeNukemTimeToKillRecomp: Port = {
  schema: "port",
  id: "duke-nukem-time-to-kill-recomp",
  title: "Duke Nukem: Time to Kill Recompiled",
  game: "Duke Nukem: Time to Kill",
  developers: ["alexbeavs"],
  publisher: "GT Interactive",
  originalYear: 1998,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.3.6", date: "2026-09-04" },
  sources: ["https://github.com/alexbeavs-ps1-ports/duke-nukem-time-to-kill-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Duke Nukem: Time to Kill is a 1998 third-person shooter video game developed by n-Space and published by GT Interactive for the PlayStation. It received mostly positive reviews.",
  summaryEs: "Duke Nukem Time to Kill es un videojuego de acción-aventura en tercera persona, desarrollado por n-Space y 3D Realms, distribuido por GT Interactive. Fue lanzado exclusivamente para la consola PlayStation el 30 de septiembre de 1998 en Estados Unidos y el 15 de febrero de 1999 en Europa.",
  notes:
    "Recompilation of Duke Nukem: Time to Kill (PS1, USA SLUS-00583) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Duke Nukem: Time to Kill (PS1, USA SLUS-00583) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/duke-nukem-time-to-kill-recomp/releases/download/v0.3.6/Duke-Nukem-Time-to-Kill-Recomp-0.3.6-windows-x64.zip",
      size: "28.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/duke-nukem-time-to-kill-recomp/releases/download/v0.3.6/Duke-Nukem-Time-to-Kill-Recomp-0.3.6-linux-x64.zip",
      size: "26.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/duke-nukem-time-to-kill-recomp/releases/download/v0.3.6/Duke-Nukem-Time-to-Kill-Recomp-0.3.6-macos-x64.zip",
      size: "24.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/duke-nukem-time-to-kill-recomp/releases/download/v0.3.6/Duke-Nukem-Time-to-Kill-Recomp-0.3.6-macos-arm64.zip",
      size: "24.6 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Duke%20Nukem%20-%20Time%20to%20Kill%20(Europe).png",
    alt: "Duke Nukem: Time to Kill (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Duke%20Nukem%20-%20Time%20to%20Kill%20(Europe).png",
      alt: "Duke Nukem: Time to Kill (screenshot)",
      credit: "Libretro",
    },
  ],
};
