import type { Port } from "@/lib/ports/schema";

export const chupathingyceChupathingyce: Port = {
  schema: "port",
  id: "chupathingyce-chupathingyce",
  title: "Halo: Combat Evolved (Chupathingy)",
  game: "Halo: Combat Evolved",
  developers: ["ChupathingyCE"],
  publisher: "Microsoft Game Studios",
  originalYear: 2001,
  portType: "decompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android", "windows", "linux", "macos"],
  status: "beta",
  release: { version: "0.9.2c", date: "2026-12-03" },
  sources: ["https://github.com/ChupathingyCE/chupathingyce"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/ChupathingyCE/chupathingyce/releases/download/v0.9.0d/chupathingyce-android64-release.zip",
      size: "61.7 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/ChupathingyCE/chupathingyce/releases/download/v0.9.0d/chupathingyce-linux64-release.zip",
      size: "51.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/ChupathingyCE/chupathingyce/releases/download/v0.9.0d/chupathingyce-linux-release.zip",
      size: "44.0 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/ChupathingyCE/chupathingyce/releases/download/v0.9.0d/chupathingyce-macos-release.zip",
      size: "31.7 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/ChupathingyCE/chupathingyce/releases/download/v0.9.0d/chupathingyce-linux64-release.AppImage",
      size: "24.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/ChupathingyCE/chupathingyce/HEAD/docs/screenshots/carnage-report.jpg",
      alt: "Halo: Combat Evolved port screenshot",
      credit: "ChupathingyCE/chupathingyce",
    },
    {
      src: "https://raw.githubusercontent.com/ChupathingyCE/chupathingyce/HEAD/docs/screenshots/danger-canyon.jpg",
      alt: "Halo: Combat Evolved port screenshot",
      credit: "ChupathingyCE/chupathingyce",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/80/Halo_-_Combat_Evolved_%28XBox_version_-_box_art%29.jpg",
    alt: "Halo: Combat Evolved (box art)",
    credit: "Wikipedia",
  },
  summary: "Halo: Combat Evolved is a 2001 first-person shooter game developed by Bungie and published by Microsoft Game Studios. The game was released on November 15, 2001 for the Xbox, with ports to Microsoft Windows and Mac OS X released in 2003. It is the first installment in the Halo franchise. Set in the 26th century, players assume the role of Master Chief, a cybernetically enhanced supersoldier.",
  summaryEs: "Halo: Combat Evolved, comúnmente conocido como Halo, Halo CE o Halo 1, es un videojuego de disparos en primera persona desarrollado por Bungie Studios y publicado por Microsoft Game Studios el 15 de noviembre de 2001, a manera de título debut de la videoconsola Xbox, y de la cual es considerado como su aplicación asesina. Es el primer juego de la franquicia Halo.",
  notes: "Halo: Combat Evolved: decompilation by ChupathingyCE for Android, Windows, Linux, macOS. Bring your own copy of the game.",
  notesEs: "Halo: Combat Evolved: decompilación de ChupathingyCE para Android, Windows, Linux, macOS. Aporta tu propia copia del juego.",
};
