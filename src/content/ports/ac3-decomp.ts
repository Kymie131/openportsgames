import type { Port } from "@/lib/ports/schema";

export const ac3Decomp: Port = {
  schema: "port",
  id: "ac3-decomp",
  title: "Ac3-Decomp",
  game: "Ace Combat 3: Electrosphere",
  developers: ["vzepec"],
  publisher: "Namco",
  originalYear: 1999,
  portType: "decompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/vzepec/ac3-decomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Ace%20Combat%203%20-%20Electrosphere%20(USA).png",
      alt: "Ace Combat 3: Electrosphere gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/12/Ace_Combat_3_cover.jpg",
    alt: "Ace Combat 3: Electrosphere (box art)",
    credit: "Wikipedia",
  },
  summary: "Ace Combat 3: Electrosphere is a 1999 combat flight simulation game by Namco for the PlayStation. The third game in the Ace Combat franchise, it was released in Japan on May 27, 1999, and internationally the following year. Players fly fighter aircraft and must complete a variety of mission objectives, such as destroying squadrons of enemy planes or protecting a base from an invading unit.",
  summaryEs: "Ace Combat 3: Electrosphere es un videojuego de simulador de vuelo de combate desarrollado y publicado por Namco para PlayStation. Fue lanzado en Japón en 1999 y en Europa y Norteamérica en 2000. El tercero de la serie Ace Combat de la compañía, Electrosphere presenta una estética más futurista en comparación con el tema moderno de sus predecesores. Los jugadores controlan uno de varios tipos diferentes de aviones y deben completar varios objetivos de la misión, como destruir una flota de enemigos o proteger una base del fuego enemigo.",
  notes: "Ace Combat 3: Electrosphere (Namco, 1999) for Android (decompilation). Needs your own copy of the game.",
  notesEs: "Ace Combat 3: Electrosphere (Namco, 1999) para Android (decompilación). Necesita tu propia copia del juego.",
};
