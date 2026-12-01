import type { Port } from "@/lib/ports/schema";

export const perfectDarkAndroid: Port = {
  schema: "port",
  id: "perfect-dark-android",
  title: "Perfect Dark (Android)",
  game: "Perfect Dark",
  developers: ["izzy2lost"],
  publisher: "Rare",
  originalYear: 2000,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "2.0.0", date: "2026-08-27" },
  sources: ["https://github.com/izzy2lost/perfect_dark"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["perfect-dark-port"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/izzy2lost/perfect_dark/releases/download/2.0.0/app-release.apk",
      size: "14.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Perfect%20Dark%20(USA).png",
      alt: "Perfect Dark gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/32/Perfect_dark_box.jpg",
    alt: "Perfect Dark (box art)",
    credit: "Wikipedia",
  },
  summary: "Perfect Dark is a 2000 first-person shooter game developed and published by Rare for the Nintendo 64. The first game of the Perfect Dark series, it follows Joanna Dark, an agent of the Carrington Institute research centre, as she attempts to stop an extraterrestrial conspiracy by rival corporation dataDyne. The game features a campaign mode where the player must complete a series of levels to progress through the story, as well as a range of multiplayer options, including a co-operative mode and traditional deathmatch settings with computer-controlled bots.",
  summaryEs: "Perfect Dark es un videojuego de disparos en primera persona de 2000 desarrollado y publicado por Rare para Nintendo 64. Es el primer juego de la serie Perfect Dark y sigue a Joanna Dark, una agente del centro de investigación del Instituto Carrington, mientras intenta detener una conspiración extraterrestre por una corporación rival llamada dataDyne.",
  notes: "Android port of the n64decomp/perfect_dark port of Perfect Dark (Nintendo 64, 2000). Work in progress. Latest release: 2.0.0.",
  notesEs: "Port para Android del port n64decomp/perfect_dark de Perfect Dark (Nintendo 64, 2000). En desarrollo. Última release: 2.0.0.",
};
