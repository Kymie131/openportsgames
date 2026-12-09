import type { Port } from "@/lib/ports/schema";

export const finalFantasy13WhiteRecomp: Port = {
  schema: "port",
  id: "final-fantasy-13-white-recomp",
  title: "Final Fantasy XIII (WhiteRecomp)",
  game: "Final Fantasy XIII",
  developers: ["ps4star"],
  publisher: "Square Enix",
  originalYear: 2009,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "macos", "linux", "android"],
  status: "alpha",
  release: { version: "0.0.34", date: "2026-12-08" },
  sources: ["https://github.com/ps4star/WhiteRecomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 3"],
  summary:
    "Final Fantasy XIII is a 2009 role-playing game developed and published by Square Enix. Lightning and her allies fight against the fal'Cie in the world of Cocoon.",
  summaryEs:
    "Final Fantasy XIII es un juego de rol de 2009 desarrollado y publicado por Square Enix. Lightning y sus aliados luchan contra los fal'Cie en el mundo de Cocoon.",
  notes:
    "WhiteRecomp builds the game from your Steam copy for Windows, macOS, Linux and Android. Requires your own game files.",
  notesEs:
    "WhiteRecomp compila el juego desde tu copia de Steam para Windows, macOS, Linux y Android. Requiere tus propios archivos del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/47/Final_Fantasy_XIII_EU_box_art.jpg",
    alt: "Final Fantasy XIII (box art)",
    credit: "Wikipedia",
  },
};
