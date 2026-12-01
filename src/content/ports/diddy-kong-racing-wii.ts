import type { Port } from "@/lib/ports/schema";

export const diddyKongRacingWii: Port = {
  schema: "port",
  id: "diddy-kong-racing-wii",
  title: "Diddy Kong Racing (Wii)",
  game: "Diddy Kong Racing",
  developers: ["Ch1nguya"],
  publisher: "Nintendo",
  originalYear: 1997,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["wii"],
  status: "beta",
  release: { version: "0.1.0-alpha", date: "2026-10-18" },
  sources: ["https://github.com/Ch1nguya/DKR-R-WII"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Wii",
      url: "https://github.com/Ch1nguya/DKR-R-WII/releases/download/v0.1.0-alpha/DKR-R-Wii-0.1.0-alpha.zip",
      size: "3.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Ch1nguya/DKR-R-WII/HEAD/docs/screenshots/dkrr-1.png",
      alt: "Diddy Kong Racing port screenshot",
      credit: "Ch1nguya/DKR-R-WII",
    },
    {
      src: "https://raw.githubusercontent.com/Ch1nguya/DKR-R-WII/HEAD/docs/screenshots/dkrr-2.png",
      alt: "Diddy Kong Racing port screenshot",
      credit: "Ch1nguya/DKR-R-WII",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/72/Diddy_Kong_Racing_Cover_Art.png",
    alt: "Diddy Kong Racing (box art)",
    credit: "Wikipedia",
  },
  summary: "Diddy Kong Racing is a 1997 kart racing game developed and published by Rare for the Nintendo 64. The game revolves around Diddy Kong and his friends' attempt to defeat the intergalactic antagonist, a wizard pig named Wizpig, through winning a series of races. The player takes control of any of the featured characters throughout the game. Diddy Kong Racing features five worlds with four racetracks each, and the ability to drive a car, hovercraft, or pilot an aeroplane.",
  summaryEs: "Diddy Kong Racing es un videojuego de carreras para Nintendo 64 desarrollado por Rare. Fue lanzado al mercado en noviembre de 1997. Se vendieron 800.000 copias en las 2 semanas anteriores a la Navidad de 1997, convirtiéndose así en juego más rápidamente vendido por aquel entonces según el Libro Guinness de los récords.",
  notes: "Diddy Kong Racing (Nintendo, 1997) running on Wii through static recompilation. Latest release: v0.1.0-alpha. You need your own copy of the game.",
  notesEs: "Diddy Kong Racing (Nintendo, 1997) en Wii mediante recompilación estática. Última release: v0.1.0-alpha. Necesitas tu propia copia del juego.",
};
