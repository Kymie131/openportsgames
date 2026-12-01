import type { Port } from "@/lib/ports/schema";

export const blackAndroid: Port = {
  schema: "port",
  id: "black-android",
  title: "BLACK (Android)",
  game: "BLACK",
  developers: ["RanggaCasper"],
  publisher: "Electronic Arts",
  originalYear: 2006,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.5.0", date: "2026-10-21" },
  sources: ["https://github.com/RanggaCasper/Black-Android"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["Xbox"],
  summary: "Black is a 2006 first-person shooter game developed by Criterion Games and published by Electronic Arts (EA) for the PlayStation 2 and Xbox. The player assumes control of Jack Kellar, a US Army special forces soldier being interrogated about his previous missions involving a terrorist operation. Gameplay involves players fighting terrorists by using firearms and grenades. The game is notable and was heavily promoted for its large focus on destructive effects and explosions during gameplay, as well as its cinema-inspired action and sound quality.",
  summaryEs: "Black puede referirse a:Black (Alabama), pueblo en el estado de Alabama (Estados Unidos). Black (banda), banda británica de música liderada por Colin Vearncombe (1962-2016), reconocido como Black. Black (canción de Pearl Jam), canción de Pearl Jam de 1991. Black (película de 2005), película india de 2005. Black (película de 2015) (2015), película belga dirigida por Adil El Arbi y Bilall Fallah. Black (videojuego), videojuego en primera persona de 2006. Black (serie de televisión), serie de televisión surcoreana de 2017. Black (mascota), mascota del mundial Canadá-Estados Unidos-México 2026.",
  downloads: [
    {
      label: "Android",
      url: "https://github.com/RanggaCasper/Black-Android/releases/download/v1.8.1/Black-1.8.1.apk",
      size: "21.3 MB",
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
  notes: "Native Android port of BLACK (Xbox) with touch controls, gyroscope aiming, controller support and extended graphics options. Bring your own disc image.",
  notesEs: "Port nativo para Android de BLACK (Xbox) con controles táctiles, puntería por giroscopio, mando y opciones gráficas ampliadas. Aporta tu propio volcado del disco.",
};
