import type { Port } from "@/lib/ports/schema";

export const dubrovskiyYevhenStakelogicGt2Pc: Port = {
  schema: "port",
  id: "dubrovskiy-yevhen-stakelogic-gt-2-pc",
  title: "Gran Turismo 2 (gt-2-pc)",
  game: "Gran Turismo 2",
  developers: ["dubrovskiy-yevhen-stakelogic"],
  publisher: "Sony Computer Entertainment",
  originalYear: 1999,
  portType: "source-port",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["web", "windows", "macos"],
  status: "beta",
  release: { version: "0.8.1", date: "2026-09-30" },
  sources: ["https://github.com/dubrovskiy-yevhen-stakelogic/gt-2-pc"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows x64",
      url: "https://github.com/dubrovskiy-yevhen-stakelogic/gt-2-pc/releases/download/v0.9.2/GT2-0.9.2-windows-x64.zip",
      size: "12.8 MB",
    },
    {
      label: "Windows x64",
      url: "https://github.com/dubrovskiy-yevhen-stakelogic/gt-2-pc/releases/download/v0.9.2/GT2-0.9.2-windows-x64.msi",
      size: "12.0 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/dubrovskiy-yevhen-stakelogic/gt-2-pc/releases/download/v0.9.2/GT2-0.9.2-macos-x86_64.dmg",
      size: "6.4 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/dubrovskiy-yevhen-stakelogic/gt-2-pc/releases/download/v0.9.2/GT2-0.9.2-macos-arm64.dmg",
      size: "5.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/dubrovskiy-yevhen-stakelogic/gt-2-pc/releases/download/v0.9.2/GT2-0.9.2-macos-x86_64.zip",
      size: "5.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/dubrovskiy-yevhen-stakelogic/gt-2-pc/releases/download/v0.9.2/GT2-0.9.2-macos-arm64.zip",
      size: "5.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Gran%20Turismo%202%20(USA)%20(Arcade%20Mode).png",
      alt: "Gran Turismo 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6b/GranTurismo2.jpg",
    alt: "Gran Turismo 2 (box art)",
    credit: "Wikipedia",
  },
  summary: "Gran Turismo 2 is a 1999 sim racing video game developed by Polyphony Digital and published by Sony Computer Entertainment for the PlayStation. It is the sequel to Gran Turismo, the second installment of the Gran Turismo series, and the first video game to be developed by Polyphony Digital.",
  summaryEs: "Gran Turismo 2 es un videojuego de carreras para la PlayStation de Sony. Gran Turismo 2 fue desarrollado por Polyphony Digital y publicado por Sony Computer Entertainment en 1999. Es la secuela de Gran Turismo. Fue bien recibido de forma pública y crítica, con 1.71 millones de copias en Japón, 20.000 en el sudeste asiático, 3.96 millones en América del Norte y 3.68 millones en Europa por un total de 9.37 millones de copias al 30 de abril de 2008, y, finalmente, convertirse en un juego de Sony Greatest Hits. El título recibió un promedio de 93% en el agregado de Metacritic.",
  notes: "Gran Turismo 2: source port by dubrovskiy-yevhen-stakelogic for the browser, Windows, macOS. Playable in the browser.",
  notesEs: "Gran Turismo 2: source port de dubrovskiy-yevhen-stakelogic para el navegador, Windows, macOS. Jugable en el navegador.",
};
