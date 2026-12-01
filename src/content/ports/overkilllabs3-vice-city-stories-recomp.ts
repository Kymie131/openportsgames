import type { Port } from "@/lib/ports/schema";

export const overkilllabs3ViceCityStoriesRecomp: Port = {
  schema: "port",
  id: "overkilllabs3-vice-city-stories-recomp",
  title: "Grand Theft Auto: Vice City Stories (Vice City Stories Recomp)",
  game: "Grand Theft Auto: Vice City Stories",
  developers: ["OverkillLabs3"],
  publisher: "Rockstar Games",
  originalYear: 2007,
  portType: "recompilation",
  genre: "open-world",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "macos"],
  status: "beta",
  release: { version: "1.0.0", date: "2026-10-05" },
  sources: ["https://github.com/OverkillLabs3/vice-city-stories-recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation Portable"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/OverkillLabs3/vice-city-stories-recomp/releases/download/v1.0.0/VCSNative-Windows.zip",
      size: "19.9 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/OverkillLabs3/vice-city-stories-recomp/releases/download/v1.0.0/VCSNative-macOS.zip",
      size: "19.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Snaps/Grand%20Theft%20Auto%20-%20Vice%20City%20Stories%20(USA).png",
      alt: "Grand Theft Auto: Vice City Stories gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%20Portable/Named_Boxarts/Grand%20Theft%20Auto%20-%20Vice%20City%20Stories%20(USA).png",
    alt: "Grand Theft Auto: Vice City Stories (box art)",
    credit: "Box art",
  },
  summary: "Grand Theft Auto: Vice City Stories is a 2006 action-adventure game developed by Rockstar Leeds and Rockstar North, and published by Rockstar Games. The tenth entry in the Grand Theft Auto series, the game was initially released as a PlayStation Portable exclusive in October 2006. A PlayStation 2 port was released in March 2007. Set within the fictional Vice City in 1984, the game is a prequel to 2002's Grand Theft Auto: Vice City and follows the exploits of ex-soldier Victor \"Vic\" Vance, a minor character originally featured in said game.",
  summaryEs: "Grand Theft Auto: Vice City Stories es el décimo videojuego desarrollado por Rockstar Leeds y Rockstar North, y publicado por Rockstar Games. La décima entrada de la serie Grand Theft Auto, el juego fue lanzado inicialmente como una exclusiva de PlayStation Portable en octubre de 2006. En marzo de 2007 se lanzó un puerto PlayStation 2. Ambientado dentro de la ficticia Vice City en 1984, el juego es una precuela de Grand Theft Auto: Vice City, y sigue las hazañas del ex soldado Victor \"Vic\" Vance, un personaje menor que apareció originalmente en dicho juego.",
  notes: "Grand Theft Auto: Vice City Stories: static recompilation by OverkillLabs3 for Windows, macOS. Bring your own copy of the game.",
  notesEs: "Grand Theft Auto: Vice City Stories: recompilación estática de OverkillLabs3 para Windows, macOS. Aporta tu propia copia del juego.",
};
