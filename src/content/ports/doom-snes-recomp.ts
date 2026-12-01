import type { Port } from "@/lib/ports/schema";

export const doomSnesRecomp: Port = {
  schema: "port",
  id: "doom-snes-recomp",
  title: "Doom SNES (PC Recompilation)",
  game: "Doom",
  developers: ["Cacodemontube"],
  publisher: "id Software",
  originalYear: 1995,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos"],
  status: "alpha",
  release: { version: "0.04", date: "2026-10-22" },
  sources: ["https://github.com/Cacodemontube/DoomSNESRecomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  downloads: [
    {
      label: "Windows x64",
      url: "https://github.com/Cacodemontube/DoomSNESRecomp/releases/download/v0.04/DoomSNESRecomp-v0.04-Windows-x64.zip",
      size: "5.8 MB",
    },
    {
      label: "Windows x86",
      url: "https://github.com/Cacodemontube/DoomSNESRecomp/releases/download/v0.04/DoomSNESRecomp-v0.04-Windows-x86.zip",
      size: "5.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/Cacodemontube/DoomSNESRecomp/releases/download/v0.04/DoomSNESRecomp-v0.04-Linux-x64.zip",
      size: "4.6 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/Cacodemontube/DoomSNESRecomp/releases/download/v0.04/DoomSNESRecomp-v0.04-macOS-x64.zip",
      size: "4.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/Cacodemontube/DoomSNESRecomp/releases/download/v0.04/DoomSNESRecomp-v0.04-macOS-arm64.zip",
      size: "3.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Snaps/Doom%20(USA).png",
      alt: "Doom gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/57/Doom_cover_art.jpg",
    alt: "Doom (box art)",
    credit: "Wikipedia",
  },
  summary: "Doom is a 1993 first-person shooter game developed and published by id Software for MS-DOS. It is the first installment in the Doom franchise. The player assumes the role of a space marine, later unofficially referred to as Doomguy, fighting through hordes of undead humans and invading demons. The game begins on the moons of Mars and finishes in hell, with the player traversing each level to find its exit or defeat its final boss. It is an early example of 3D graphics in video games, and has enemies and objects as 2D images, a technique sometimes referred to as 2.5D graphics.",
  summaryEs: "Doom es un videojuego de disparos en primera persona desarrollado y publicado por id Software. Lanzado el 10 de diciembre de 1993 para DOS, es la primera entrega de la franquicia Doom. El jugador asume el papel de un marine espacial, más tarde conocido extraoficialmente como Doomguy, que lucha contra hordas de humanos no muertos y demonios invasores. El juego comienza en las lunas de Marte y termina en el infierno, y el jugador atraviesa cada nivel para encontrar la salida o derrotar a su jefe final.",
  notes: "Native PC port of SNES Doom (1995) built with SNESRecomp, with quality-of-life improvements. Work in progress. Latest release: v0.03.",
  notesEs: "Port nativo a PC del Doom de Super Nintendo (1995) construido con SNESRecomp, con mejoras de calidad de vida. En desarrollo. Última release: v0.03.",
};
