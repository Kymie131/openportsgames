import type { Port } from "@/lib/ports/schema";

export const castlevaniaLegacyOfDarknessRecomp: Port = {
  schema: "port",
  id: "castlevania-legacy-of-darkness-recomp",
  title: "Castlevania: Legacy of Darkness (PC)",
  game: "Castlevania: Legacy of Darkness",
  developers: ["sergiomanzur"],
  publisher: "Konami",
  originalYear: 1999,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","android"],
  status: "alpha",
  release: { version: "0.2.31", date: "2026-09-29" },
  sources: ["https://github.com/sergiomanzur/cvlod_recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["castlevania-64-recomp"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/sergiomanzur/cvlod_recomp/releases/download/v0.2.31/LodRecomp-v0.2.31-android.apk",
      size: "83.8 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/sergiomanzur/cvlod_recomp/releases/download/v0.2.31/LodRecomp-v0.2.31-windows-x64.zip",
      size: "28.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Castlevania%20-%20Legacy%20of%20Darkness%20(USA).png",
      alt: "Castlevania: Legacy of Darkness gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/37/Castlevania_Legacy_of_Darkness.jpg",
    alt: "Castlevania: Legacy of Darkness (box art)",
    credit: "Wikipedia",
  },
  summary: "Castlevania: Legacy of Darkness is a 1999 action-adventure game developed and published by Konami for the Nintendo 64. A prequel and expanded version of Castlevania , also released earlier in the year on the same platform, it contains a revision of the original game with improved graphics, added villains, and alternate versions of some levels.",
  summaryEs: "Castlevania Legacy of Darkness es un videojuego desarrollado y publicado por Konami para Nintendo 64. Pertenece a la serie Castlevania y es una precuela del videojuego Castlevania 64, publicado con anterioridad también para Nintendo 64 pero con una historia posterior dentro de la saga. Castlevania: Legacy of Darkness salió al mercado el 30 de noviembre de 1999 en Norteamérica, el 25 de diciembre de 1999 en Japón y el 3 de marzo de 2000 en Europa, siendo el segundo y último juego de la serie Castlevania que llegó a Nintendo 64.",
  notes: "Castlevania: Legacy of Darkness (Nintendo 64, 1999) recompiled into a native executable with N64Recomp, with Windows and Android builds. Bring your own ROM. Latest release: v0.2.31.",
  notesEs: "Castlevania: Legacy of Darkness (Nintendo 64, 1999) recompilado a un ejecutable nativo con N64Recomp, con builds de Windows y Android. Aporta tu propia ROM. Última release: v0.2.31.",
};
