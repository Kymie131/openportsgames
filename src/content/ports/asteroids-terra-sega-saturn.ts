import type { Port } from "@/lib/ports/schema";

export const asteroidsTerraSegaSaturn: Port = {
  schema: "port",
  id: "asteroids-terra-sega-saturn",
  title: "Asteroids Terra (Sega Saturn)",
  game: "Asteroids Terra",
  developers: ["mxfolken"],
  publisher: "mxfolken",
  originalYear: 2021,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  category: "homebrew",
  platforms: ["saturn"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/mxfolken/AsteroidsTerra"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Sega Saturn"],
  summary: "Asteroids Terra is a 2021 homebrew shooter for the Sega Saturn, developed by mxfolken. It is built from scratch for the console.",
  summaryEs: "Asteroids Terra es un juego de disparos casero de 2021 para Sega Saturn, desarrollado por mxfolken. Está construido desde cero para la consola.",  downloads: [
    {
      label: "Saturn",
      url: "https://github.com/mxfolken/AsteroidsTerra/releases/download/1/asteroid.part01.rar",
      size: "20.0 MB",
    },
    {
      label: "Saturn",
      url: "https://github.com/mxfolken/AsteroidsTerra/releases/download/1/asteroid.part02.rar",
      size: "20.0 MB",
    },
    {
      label: "Saturn",
      url: "https://github.com/mxfolken/AsteroidsTerra/releases/download/1/asteroid.part03.rar",
      size: "20.0 MB",
    },
    {
      label: "Saturn",
      url: "https://github.com/mxfolken/AsteroidsTerra/releases/download/1/asteroid.part04.rar",
      size: "20.0 MB",
    },
    {
      label: "Saturn",
      url: "https://github.com/mxfolken/AsteroidsTerra/releases/download/1/asteroid.part05.rar",
      size: "20.0 MB",
    },
    {
      label: "Saturn",
      url: "https://github.com/mxfolken/AsteroidsTerra/releases/download/1/asteroid.part06.rar",
      size: "10.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/mxfolken/AsteroidsTerra/HEAD/screenshots/1.png",
      alt: "Asteroids Terra port screenshot",
      credit: "mxfolken/AsteroidsTerra",
    },
    {
      src: "https://raw.githubusercontent.com/mxfolken/AsteroidsTerra/HEAD/screenshots/2.png",
      alt: "Asteroids Terra port screenshot",
      credit: "mxfolken/AsteroidsTerra",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/asteroids-terra.svg",
    alt: "Asteroids Terra (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Asteroids Terra (Homebrew, 2021) running on saturn through source port. Latest release: 1. You need your own copy of the game.",
  notesEs: "Asteroids Terra (Homebrew, 2021) en saturn mediante port de código. Última release: 1. Necesitas tu propia copia del juego.",
};
