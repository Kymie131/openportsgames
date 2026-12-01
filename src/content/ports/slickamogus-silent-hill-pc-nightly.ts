import type { Port } from "@/lib/ports/schema";

export const slickamogusSilentHillPcNightly: Port = {
  schema: "port",
  id: "slickamogus-silent-hill-pc-nightly",
  title: "Silent Hill (silent-hill-pc-nightly)",
  game: "Silent Hill",
  developers: ["SlickAmogus"],
  publisher: "Konami",
  originalYear: 1999,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "2026.10.16.1", date: "2026-10-16" },
  sources: ["https://github.com/SlickAmogus/silent-hill-pc-nightly"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/SlickAmogus/silent-hill-pc-nightly/releases/download/beta-2026.10.26.1/SHPC_beta-2026.10.26.1.zip",
      size: "79.6 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/SlickAmogus/silent-hill-pc-nightly/releases/download/beta-2026.10.26.1/SHPC-linux-x64.tar.gz",
      size: "18.3 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/SlickAmogus/silent-hill-pc-nightly/releases/download/beta-2026.10.26.1/SHPC-macos-arm64.dmg",
      size: "8.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/SlickAmogus/silent-hill-pc-nightly/releases/download/beta-2026.10.26.1/SHPC-macos-arm64.zip",
      size: "5.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Silent%20Hill%20(USA).png",
      alt: "Silent Hill gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Silent%20Hill%20(USA).png",
    alt: "Silent Hill (box art)",
    credit: "Box art",
  },
  summary: "Silent Hill is a 1999 survival horror video game developed by Konami's Team Silent and published by Konami for the PlayStation. It is the first installment in the Silent Hill video game series. The game follows Harry Mason as he searches for his missing adopted daughter in the eponymous fictional American town of Silent Hill. Stumbling upon a cult conducting a rite to revive a deity it worships, he discovers her true origin. Five game endings are possible, depending on the actions taken by the player, including one joke ending.",
  summaryEs: "Silent Hill es un videojuego de terror y supervivencia desarrollado por Team Silent y publicado por Konami, un grupo de Konami Computer Entertainment Tokyo. Fue lanzado para PlayStation en Norteamérica en enero de 1999, y en Japón y Europa más tarde ese mismo año. Silent Hill emplea una cámara en tercera persona y entornos tridimensionales en tiempo real; los desarrolladores usaron niebla y oscuridad para disfrazar las limitaciones del hardware.",
  notes: "Silent Hill: decompilation by SlickAmogus for Windows. Bring your own copy of the game.",
  notesEs: "Silent Hill: decompilación de SlickAmogus para Windows. Aporta tu propia copia del juego.",
};
