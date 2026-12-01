import type { Port } from "@/lib/ports/schema";

export const psydoom: Port = {
  schema: "port",
  id: "psydoom",
  title: "PsyDoom (PlayStation Doom backport)",
  game: "Doom",
  developers: ["BodbDearg"],
  publisher: "id Software",
  originalYear: 1995,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos"],
  status: "stable",
  release: { version: "1.1.1", date: "2023-06-13" },
  sources: ["https://github.com/BodbDearg/PsyDoom"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "macOS",
      url: "https://github.com/BodbDearg/PsyDoom/releases/download/releases/1.1.1/PsyDoom_1.1.1_MacOS_x86_64_Arm64.zip",
      size: "8.5 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/BodbDearg/PsyDoom/releases/download/releases/1.1.1/PsyDoom_1.1.1_Linux_x86_64.AppImage",
      size: "5.2 MB",
    },
    {
      label: "Linux arm64",
      url: "https://github.com/BodbDearg/PsyDoom/releases/download/releases/1.1.1/PsyDoom_1.1.1_Linux_AArch64.AppImage",
      size: "5.0 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/BodbDearg/PsyDoom/releases/download/releases/1.1.1/PsyDoom_1.1.1_Linux_ArmHF.AppImage",
      size: "4.4 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/BodbDearg/PsyDoom/releases/download/releases/1.1.1/PsyDoom_1.1.1_Windows_x86_64.zip",
      size: "1.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Doom%20(USA).png",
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
  notes: "Backport of PlayStation Doom and Final Doom to PC via reverse engineering: the game's original MIPS code was gradually converted into structured C++ and now runs natively, with the PSX GPU and SPU emulated and an optional Vulkan renderer. Release 1.1.1 ships Windows, macOS and Linux (AppImage) builds.",
  notesEs: "Retroport de Doom y Final Doom de PlayStation a PC mediante ingeniería inversa: el código MIPS original se convirtió progresivamente en C++ estructurado y ahora se ejecuta de forma nativa, con la GPU y la SPU de PSX emuladas y un renderizador Vulkan opcional. La release 1.1.1 publica builds para Windows, macOS y Linux (AppImage).",
};
