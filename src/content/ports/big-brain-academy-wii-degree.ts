import type { Port } from "@/lib/ports/schema";

export const BigBrainAcademyWiiDegree: Port = {
  schema: "port",
  id: "big-brain-academy-wii-degree",
  title: "Big Brain Academy: Wii Degree",
  game: "Big Brain Academy: Wii Degree",
  developers: ["vabold"],
  publisher: "Nintendo",
  originalYear: 2007,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/vabold/bba-wd"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Big%20Brain%20Academy_%20Wii%20Degree%20(USA).png",
      alt: "Big Brain Academy: Wii Degree gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Wii/Named_Boxarts/Big%20Brain%20Academy%20-%20Wii%20Degree%20(USA)%20(En,Fr,Es).png",
    alt: "Big Brain Academy: Wii Degree (box art)",
    credit: "Box art",
  },
  summary: "Big Brain Academy: Wii Degree, known in PAL regions as Big Brain Academy for Wii, is a video game released for the Wii. A sequel to the game Big Brain Academy for the Nintendo DS, it too claims to measure a player's brain's weight, but with new games and puzzles to solve. The game makes use of Miis and uses WiiConnect24 features, allowing competition amongst users' friends, whose codes are automatically imported from the Wii's internal address book.",
  summaryEs: "Big Brain Academy: Wii Degree, conocido en Europa como Big Brain Academy para Wii y en Japón como Wii de Yawaraka Atama Juku es un videojuego de lógica para la consola Wii de Nintendo. Se trata de varios minijuegos que ponen a prueba el intelecto en áreas como Memoria, Agilidad, Matemáticas y otras. Permite que jueguen de 1 a 8 personas y evalúa las habilidades de cada competidor y las compara con las del resto.",
  notes: "Matching decompilation of Big Brain Academy: Wii Degree.",
  notesEs: "Decompilación que coincide de Big Brain Academy: Wii Degree.",
};
