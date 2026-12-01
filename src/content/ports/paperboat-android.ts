import type { Port } from "@/lib/ports/schema";

export const paperboatAndroid: Port = {
  schema: "port",
  id: "paperboat-android",
  title: "PaperBoat (Android)",
  game: "Paper Mario",
  developers: ["chris43123"],
  publisher: "Nintendo",
  originalYear: 2000,
  portType: "source-port",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.1.0-airx.1", date: "2026-09-25" },
  sources: ["https://github.com/chris43123/PaperBoat"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/chris43123/PaperBoat/releases/download/v1.1.0-airx.1/Paperboat-1.1.0-airx.1-arm64.apk",
      size: "39.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Paper%20Mario%20(USA).png",
      alt: "Paper Mario gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Boxarts/Paper%20Mario%20(USA).png",
    alt: "Paper Mario (box art)",
    credit: "Box art",
  },
  summary: "Paper Mario is a 2000 role-playing video game developed by Intelligent Systems and published by Nintendo for the Nintendo 64 home video game console. Paper Mario is the first game in the Paper Mario series. First released in Japan in 2000 and then internationally in 2001, Paper Mario was later re-released for Nintendo's Wii Virtual Console in July 2007, the Wii U Virtual Console in April 2015, and the Nintendo Classics service on December 10, 2021.",
  summaryEs: "Paper Mario es un videojuego de rol desarrollado por Intelligent Systems y publicado por Nintendo para la videoconsola doméstica Nintendo 64. Es el primer videojuego de la serie del mismo nombre. Lanzado por primera vez en Japón en el año 2000 y luego a nivel internacional en 2001, ha sido relanzado más tarde para la Consola Virtual de Wii en julio de 2007, la de Wii U en abril de 2015 y en Nintendo Switch Online + Expansion Pack el 10 de diciembre de 2021.",
  notes: "Paper Mario (Nintendo, 2000) for Android (source port). Latest release: v1.1.0-airx.1. Needs your own copy of the game.",
  notesEs: "Paper Mario (Nintendo, 2000) para Android (port de código). Última release: v1.1.0-airx.1. Necesita tu propia copia del juego.",
};
