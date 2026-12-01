import type { Port } from "@/lib/ports/schema";

export const soulcaliburPc: Port = {
  schema: "port",
  id: "soulcalibur-pc",
  title: "Soulcalibur (PC)",
  game: "Soulcalibur",
  developers: ["danielgomesvieira2000"],
  publisher: "Namco",
  originalYear: 1998,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/danielgomesvieira2000/soulcalibur-recomp"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Dreamcast"],
  summary: "Soulcalibur is a fighting game franchise developed by Bandai Namco Studios and published by Bandai Namco Entertainment.",
  summaryEs: "Soulcalibur es una serie de videojuego de lucha basados en armas cuerpo a cuerpo con una historia fantástica, de Namco Bandai Games. La serie gira en torno a una espada que, después de años de derramamiento de sangre y odio, obtiene su propia alma, la Soul Edge, y la espada para contrarrestarla, Soul Calibur. La principal particularidad de esta serie es que cada personaje tiene su propia y única arma, y un estilo de lucha variado.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Dreamcast/master/Named_Snaps/Soulcalibur%20(USA).png",
      alt: "Soulcalibur gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/soulcalibur.svg",
    alt: "SoulCalibur (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Soulcalibur (Namco, 1998) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Soulcalibur (Namco, 1998) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
