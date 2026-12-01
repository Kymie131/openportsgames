import type { Port } from "@/lib/ports/schema";

export const tgp482BlackXberecomp: Port = {
  schema: "port",
  id: "tgp482-black-xberecomp",
  title: "Black (Black - XBE Recomp)",
  game: "Black",
  developers: ["TGP482"],
  publisher: "Electronic Arts",
  originalYear: 2006,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/TGP482/BLACK-XBERecomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  wip: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  summary: "Black is a 2006 first-person shooter game developed by Criterion Games and published by Electronic Arts (EA) for the PlayStation 2 and Xbox. The player assumes control of Jack Kellar, a US Army special forces soldier being interrogated about his previous missions involving a terrorist operation. Gameplay involves players fighting terrorists by using firearms and grenades. The game is notable and was heavily promoted for its large focus on destructive effects and explosions during gameplay, as well as its cinema-inspired action and sound quality.",
  summaryEs: "Black puede referirse a:Black (Alabama), pueblo en el estado de Alabama (Estados Unidos). Black (banda), banda británica de música liderada por Colin Vearncombe (1962-2016), reconocido como Black. Black (canción de Pearl Jam), canción de Pearl Jam de 1991. Black (película de 2005), película india de 2005. Black (película de 2015) (2015), película belga dirigida por Adil El Arbi y Bilall Fallah. Black (videojuego), videojuego en primera persona de 2006. Black (serie de televisión), serie de televisión surcoreana de 2017. Black (mascota), mascota del mundial Canadá-Estados Unidos-México 2026.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/TGP482/BLACK-XBERecomp/releases/download/V3/BLACK-XBERecomp.zip",
      size: "67.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Black%20(USA).png",
      alt: "Black gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/black.svg",
    alt: "BLACK (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Black: static recompilation by TGP482 for Windows. Bring your own copy of the game.",
  notesEs: "Black: recompilación estática de TGP482 para Windows. Aporta tu propia copia del juego.",
};
