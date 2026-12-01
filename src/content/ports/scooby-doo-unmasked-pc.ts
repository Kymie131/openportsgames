import type { Port } from "@/lib/ports/schema";

export const scoobyDooUnmaskedPc: Port = {
  schema: "port",
  id: "scooby-doo-unmasked-pc",
  title: "Scooby-Doo! Unmasked (PC)",
  game: "Scooby-Doo! Unmasked",
  developers: ["josiahg2502-glitch"],
  publisher: "THQ",
  originalYear: 2005,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.1", date: "2026-10-18" },
  sources: ["https://github.com/josiahg2502-glitch/Scooby-Doo-ReMasked"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/josiahg2502-glitch/Scooby-Doo-ReMasked/releases/download/v1.0.1/ScoobyDooReMasked.zip",
      size: "138.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/josiahg2502-glitch/Scooby-Doo-ReMasked/HEAD/docs/screenshots/aquarium.jpg",
      alt: "Scooby-Doo! Unmasked port screenshot",
      credit: "josiahg2502-glitch/Scooby-Doo-ReMasked",
    },
    {
      src: "https://raw.githubusercontent.com/josiahg2502-glitch/Scooby-Doo-ReMasked/HEAD/docs/screenshots/chinatown.jpg",
      alt: "Scooby-Doo! Unmasked port screenshot",
      credit: "josiahg2502-glitch/Scooby-Doo-ReMasked",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a0/SD_Unmasked.jpg",
    alt: "Scooby-Doo! Unmasked (box art)",
    credit: "Wikipedia",
  },
  summary: "Scooby-Doo! Unmasked is a platform game based on the Scooby-Doo franchise. It was developed by Artificial Mind and Movement and published by THQ for the Xbox, PlayStation 2, GameCube, Game Boy Advance, and Nintendo DS.",
  summaryEs: "Scooby-Doo! Unmasked es un videojuego de acción y aventura publicado por THQ en 2005.",
  notes: "Scooby-Doo! Unmasked (THQ, 2005) running on Windows through static recompilation. Latest release: v1.0.1. You need your own copy of the game.",
  notesEs: "Scooby-Doo! Unmasked (THQ, 2005) en Windows mediante recompilación estática. Última release: v1.0.1. Necesitas tu propia copia del juego.",
};
