import type { Port } from "@/lib/ports/schema";

export const enrique363Voldorium: Port = {
  schema: "port",
  id: "enrique363-voldorium",
  title: "SoulCalibur",
  game: "SoulCalibur",
  developers: ["enrique363"],
  publisher: "Namco",
  originalYear: 1998,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.7", date: "2026-10-21" },
  sources: ["https://github.com/enrique363/voldorium"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Dreamcast"],
  summary: "Soulcalibur is a fighting game franchise developed by Bandai Namco Studios and published by Bandai Namco Entertainment.",
  summaryEs: "Soulcalibur es una serie de videojuego de lucha basados en armas cuerpo a cuerpo con una historia fantástica, de Namco Bandai Games. La serie gira en torno a una espada que, después de años de derramamiento de sangre y odio, obtiene su propia alma, la Soul Edge, y la espada para contrarrestarla, Soul Calibur. La principal particularidad de esta serie es que cada personaje tiene su propia y única arma, y un estilo de lucha variado.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/enrique363/voldorium/releases/download/v1.1.7/Voldorium-1.1.7-windows.zip",
      size: "1.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Dreamcast/master/Named_Snaps/Soulcalibur%20(USA).png",
      alt: "SoulCalibur gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/soulcalibur.svg",
    alt: "SoulCalibur (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "SoulCalibur: static recompilation by enrique363 for Windows. Bring your own copy of the game.",
  notesEs: "SoulCalibur: recompilación estática de enrique363 para Windows. Aporta tu propia copia del juego.",
};
