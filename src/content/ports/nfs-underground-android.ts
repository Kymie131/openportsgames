import type { Port } from "@/lib/ports/schema";

export const nfsUndergroundAndroid: Port = {
  schema: "port",
  id: "nfs-underground-android",
  title: "Need for Speed: Underground (Android)",
  game: "Need for Speed: Underground",
  developers: ["codepdbh"],
  publisher: "Electronic Arts",
  originalYear: 2003,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android", "windows"],
  status: "beta",
  release: { version: "0.2.5", date: "2026-10-20" },
  sources: ["https://github.com/codepdbh/nfsu1-recompiled"],
  license: { spdx: "NOASSERTION", note: "no license file in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["PlayStation 2"],
  downloads: [
    {
      label: "Android armv7",
      url: "https://github.com/codepdbh/nfsu1-recompiled/releases/download/v0.2.12/NFSU1-AndroidEvolved-v0.2.12-armeabi-v7a.apk",
      size: "49.0 MB",
    },
    {
      label: "Android arm64",
      url: "https://github.com/codepdbh/nfsu1-recompiled/releases/download/v0.2.12/NFSU1-AndroidEvolved-v0.2.12-arm64.apk",
      size: "41.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Need%20for%20Speed%20-%20Underground%20(USA).png",
      alt: "Need for Speed: Underground gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/52/Need_for_Speed_Underground_cover.jpg",
    alt: "Need for Speed: Underground (box art)",
    credit: "Wikipedia",
  },
  summary: "Need for Speed: Underground is a 2003 racing video game and the seventh installment in the Need for Speed series following Hot Pursuit 2 (2002). It was developed by EA Black Box and published by Electronic Arts. Three different versions of the game were produced: one for consoles and Microsoft Windows, and another for the Game Boy Advance. An arcade version developed and published by Global VR came out two years later.",
  summaryEs: "Need for Speed: Underground es un videojuego de carreras desarrollado por EA Black Box y publicado por Electronic Arts en el 2003. Es parte de la saga de videojuegos Need for Speed y ha sido desarrollado por EA Black Box.",
  notes: "Static recompilation of Need for Speed: Underground (2003) to native Android and Windows code, with no emulator. Bring your own copy of the game.",
  notesEs: "Recompilación estática de Need for Speed: Underground (2003) a código nativo para Android y Windows, sin emulador. Aporta tu propia copia del juego.",
};
