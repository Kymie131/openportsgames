import type { Port } from "@/lib/ports/schema";

export const proPinballTimeshockRecomp: Port = {
  schema: "port",
  id: "pro-pinball-timeshock-recomp",
  title: "Pro Pinball: Timeshock! Recompiled",
  game: "Pro Pinball: Timeshock!",
  developers: ["alexbeavs"],
  publisher: "Empire Interactive",
  originalYear: 1997,
  portType: "recompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.1", date: "2026-09-30" },
  sources: ["https://github.com/alexbeavs-ps1-ports/pro-pinball-timeshock-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Pro Pinball: Timeshock! is an pinball simulation video game developed by Cunning Developments and published by Empire Interactive for Microsoft Windows and PlayStation. It is the second game in the Pro Pinball series, and is themed around the concept of time travel.",
  summaryEs: "Pro Pinball Timeshock! es un juego de pinball desarrollado por la compañía Cunning Developments. Es la segunda entrega de la conocida franquicia de Empire, una de las marcas más importantes de creación de máquinas de pinball en formato físico. Asimismo, Timeshock forma parte de una trilogía, que empezó con Pro Pinball: The Web y termina con, Pro Pinball Fantastic Journey.",
  notes:
    "Recompilation of Pro Pinball: Timeshock! (PS1, USA SLUS-00639) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Pro Pinball: Timeshock! (PS1, USA SLUS-00639) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/pro-pinball-timeshock-recomp/releases/download/v0.1.1/pro-pinball-timeshock-0.1.1-windows-x64.zip",
      size: "25.0 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/pro-pinball-timeshock-recomp/releases/download/v0.1.1/pro-pinball-timeshock-0.1.1-linux-x64.zip",
      size: "23.1 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/pro-pinball-timeshock-recomp/releases/download/v0.1.1/pro-pinball-timeshock-0.1.1-macos-x64.zip",
      size: "22.5 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/pro-pinball-timeshock-recomp/releases/download/v0.1.1/pro-pinball-timeshock-0.1.1-macos-arm64.zip",
      size: "21.9 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Pro%20Pinball%20-%20Timeshock!%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Pro Pinball: Timeshock! (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Pro%20Pinball%20-%20Timeshock!%20(Europe)%20(En,Fr,De,Es,It).png",
      alt: "Pro Pinball: Timeshock! (screenshot)",
      credit: "Libretro",
    },
  ],
};
