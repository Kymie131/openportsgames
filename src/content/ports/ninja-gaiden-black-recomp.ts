import type { Port } from "@/lib/ports/schema";

export const ninjaGaidenBlackRecomp: Port = {
  schema: "port",
  id: "ninja-gaiden-black-recomp",
  title: "Ninja Gaiden Black Recompiled",
  game: "Ninja Gaiden Black",
  developers: ["gamboozino"],
  publisher: "Tecmo",
  originalYear: 2005,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux"],
  status: "beta",
  release: { version: "0.9.58", date: "2026-11-05" },
  sources: ["https://github.com/gamboozino/ngbrecomp"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  summary: "Ninja Gaiden Black is a action-adventure game in 2005.",
  summaryEs: "Ninja Gaiden Black es un videojuego hackanslash y aventura desarrollado por Team Ninja y distribuido por Tecmo en 2005.",
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/gamboozino/ngbrecomp/releases/download/v0.9.58/NinjaGaidenBlack-x86_64.AppImage",
      size: "40.0 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/gamboozino/ngbrecomp/releases/download/v0.9.58/NinjaGaidenBlack-windows-x64.zip",
      size: "19.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Ninja%20Gaiden%20Black%20(USA).png",
      alt: "Ninja Gaiden Black gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Microsoft%20-%20Xbox/Named_Boxarts/Ninja%20Gaiden%20Black%20(USA).png",
    alt: "Ninja Gaiden Black (box art)",
    credit: "libretro",
  },
  notes: "Ninja Gaiden Black (Xbox, 2005) as a native port for windows, linux via static recompilation, not an emulator. It ships no game code or data: bring your own copy. Latest release: v0.9.18.",
  notesEs: "Ninja Gaiden Black (Xbox, 2005) como port nativo para windows, linux mediante recompilación estática, no un emulador. No incluye código ni datos del juego: aporta tu propia copia. Última release: v0.9.18.",
};
