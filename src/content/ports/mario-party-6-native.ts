import type { Port } from "@/lib/ports/schema";

export const marioParty6Native: Port = {
  schema: "port",
  id: "mario-party-6-native",
  title: "Mario Party 6 (Native Port)",
  game: "Mario Party 6",
  developers: ["iirg4x"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "recompilation",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android", "windows"],
  status: "beta",
  release: { version: "0.4.0", date: "2026-09-12" },
  sources: ["https://github.com/iirg4x/mp6-native-port"],
  license: { spdx: "NOASSERTION", note: "no license file in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["GameCube"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/iirg4x/mp6-native-port/releases/download/v0.5.0/starlit-party-v0.5.0-61a99d3-android-arm64.apk",
      size: "54.7 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/iirg4x/mp6-native-port/releases/download/v0.5.0/starlit-party-v0.5.0-61a99d3-win-x64.zip",
      size: "42.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Mario%20Party%206%20(USA).png",
      alt: "Mario Party 6 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/c/c6/Mario_Party_6_Coverart.png",
    alt: "Mario Party 6 (box art)",
    credit: "Wikipedia",
  },
  summary: "Mario Party 6 is a 2004 party video game developed by Hudson Soft and published by Nintendo for the GameCube. It is the sixth installment in the Mario Party series, the third title in the series for the GameCube, and the first GameCube game to make use of a microphone add-on. The game was released in Japan on November 18, 2004, in North America on December 6, 2004, in Europe on March 18, 2005, and in Australia on September 15, 2005.",
  summaryEs: "Mario Party 6 es la sexta entrega de la saga Mario Party, desarrollada por Hudson Soft y distribuida por Nintendo y es el tercer videojuego de la saga para el Nintendo GameCube. Su lanzamiento original tuvo lugar a finales de 2004 y 18 de marzo de 2005 en Europa.",
  notes: "Native Windows and Android port of Mario Party 6 built on the byte-accurate GameCube decompilation. Game files are not included; supply your own disc.",
  notesEs: "Port nativo para Windows y Android de Mario Party 6 sobre la descompilación byte-exacta de GameCube. No incluye archivos del juego; aporta tu propio disco.",
};
