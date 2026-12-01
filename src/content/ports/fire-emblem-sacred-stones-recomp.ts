import type { Port } from "@/lib/ports/schema";

export const fireEmblemSacredStonesRecomp: Port = {
  schema: "port",
  id: "fire-emblem-sacred-stones-recomp",
  title: "Fire Emblem: The Sacred Stones (Recompiled)",
  game: "Fire Emblem: The Sacred Stones",
  developers: ["Lordingard"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","android"],
  status: "beta",
  release: { version: "0.1.20", date: "2026-10-17" },
  sources: ["https://github.com/Lordingard/SacredStonesRecomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  related: ["fire-emblem-the-sacred-stones"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Lordingard/SacredStonesRecomp/releases/download/v0.1.20/SacredStonesRecomp-0.1.20-win64.zip",
      size: "32.9 MB",
    },
    {
      label: "Android",
      url: "https://github.com/Lordingard/SacredStonesRecomp/releases/download/v0.1.20/SacredStonesRecomp-0.1.20-android-arm64.apk",
      size: "24.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Fire%20Emblem%20-%20The%20Sacred%20Stones%20(USA)%20(Virtual%20Console).png",
      alt: "Fire Emblem: The Sacred Stones gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/1e/Fire_Emblem_The_Sacred_Stones.JPG",
    alt: "Fire Emblem: The Sacred Stones (box art)",
    credit: "Wikipedia",
  },
  summary: "Fire Emblem: The Sacred Stones is a tactical role-playing game developed by Intelligent Systems, and published by Nintendo for the Game Boy Advance handheld video game console in 2004 for Japan and 2005 in the West. It is the eighth entry in the Fire Emblem series, the second to be released outside Japan, and the third and final title to be developed for the Game Boy Advance after The Binding Blade and its prequel The Blazing Blade.",
  summaryEs: "Fire Emblem: The Sacred Stones es un videojuego de rol táctico de la saga Fire Emblem, desarrollado por Intelligent Systems y publicado por Nintendo para la consola portátil Game Boy Advance en 2004 en Japón y en 2005 en Occidente. Es la octava entrega de la serie Fire Emblem,[c] la segunda en lanzarse fuera de Japón y el tercer y último título desarrollado para Game Boy Advance tras Fire Emblem: The Binding Blade y su precuela, Fire Emblem, también conocido como Fire Emblem: The Blazing Blade para diferenciarlo de la serie en sí.",
  notes: "Playable Windows and Android ARM64 static recompilation of Fire Emblem: The Sacred Stones (Game Boy Advance, 2004). Still early, but playable. Latest release: v0.1.20.",
  notesEs: "Recompilación estática ARM64 jugable para Windows y Android de Fire Emblem: The Sacred Stones (Game Boy Advance, 2004). Todavía es pronto, pero se puede jugar. Última release: v0.1.20.",
};
