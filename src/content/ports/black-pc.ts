import type { Port } from "@/lib/ports/schema";

export const blackPc: Port = {
  schema: "port",
  id: "black-pc",
  title: "BLACK (PC)",
  game: "BLACK",
  developers: ["Spark198rus"],
  publisher: "Electronic Arts",
  originalYear: 2006,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3.0", date: "2026-10-24" },
  sources: ["https://github.com/Spark198rus/black-pc"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  summary: "Black is a 2006 first-person shooter game developed by Criterion Games and published by Electronic Arts (EA) for the PlayStation 2 and Xbox. The player assumes control of Jack Kellar, a US Army special forces soldier being interrogated about his previous missions involving a terrorist operation. Gameplay involves players fighting terrorists by using firearms and grenades. The game is notable and was heavily promoted for its large focus on destructive effects and explosions during gameplay, as well as its cinema-inspired action and sound quality.",
  summaryEs: "Black puede referirse a:Black (Alabama), pueblo en el estado de Alabama (Estados Unidos). Black (banda), banda británica de música liderada por Colin Vearncombe (1962-2016), reconocido como Black. Black (canción de Pearl Jam), canción de Pearl Jam de 1991. Black (película de 2005), película india de 2005. Black (película de 2015) (2015), película belga dirigida por Adil El Arbi y Bilall Fallah. Black (videojuego), videojuego en primera persona de 2006. Black (serie de televisión), serie de televisión surcoreana de 2017. Black (mascota), mascota del mundial Canadá-Estados Unidos-México 2026.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Spark198rus/black-pc/releases/download/v0.3.0/black-pc-0.3.0-win32.zip",
      size: "929 KB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Black%20(USA).png",
      alt: "BLACK gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/black.svg",
    alt: "BLACK (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "BLACK (Electronic Arts, 2006) running on Windows through static recompilation. Latest release: v0.2.0. You need your own copy of the game.",
  notesEs: "BLACK (Electronic Arts, 2006) en Windows mediante recompilación estática. Última release: v0.2.0. Necesitas tu propia copia del juego.",
};
