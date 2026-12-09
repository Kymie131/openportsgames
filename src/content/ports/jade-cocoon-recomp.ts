import type { Port } from "@/lib/ports/schema";

export const jadeCocoonRecomp: Port = {
  schema: "port",
  id: "jade-cocoon-recomp",
  title: "Jade Cocoon: Story of the Tamamayu Recompiled",
  game: "Jade Cocoon: Story of the Tamamayu",
  developers: ["alexbeavs"],
  publisher: "Crave Entertainment",
  originalYear: 1998,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.3", date: "2026-11-15" },
  sources: ["https://github.com/alexbeavs-ps1-ports/jade-cocoon-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Jade Cocoon: Story of the Tamamayu is a role-playing video game developed by Genki exclusively for PlayStation. The game combines elements of role-playing video games and virtual pet management. It was developed by Genki in collaboration with Katsuya Kondō, character designer for the Studio Ghibli movies Kiki's Delivery Service and Ocean Waves.",
  summaryEs: "Jade Cocoon: Story of the Tamamayu es un videojuego de rol publicado por Crave Entertainment en 1998.",
  notes:
    "Recompilation of Jade Cocoon: Story of the Tamamayu (PS1, USA SLUS-00854) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Jade Cocoon: Story of the Tamamayu (PS1, USA SLUS-00854) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/jade-cocoon-recomp/releases/download/v0.1.0/jadecocoon-0.1.0-windows-x64.zip",
      size: "25.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/jade-cocoon-recomp/releases/download/v0.1.0/jadecocoon-0.1.0-linux-x64.zip",
      size: "23.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/jade-cocoon-recomp/releases/download/v0.1.0/jadecocoon-0.1.0-macos-x64.zip",
      size: "23.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/jade-cocoon-recomp/releases/download/v0.1.0/jadecocoon-0.1.0-macos-arm64.zip",
      size: "22.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Jade%20Cocoon%20-%20Story%20of%20the%20Tamamayu%20(Europe).png",
    alt: "Jade Cocoon: Story of the Tamamayu (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Jade%20Cocoon%20-%20Story%20of%20the%20Tamamayu%20(Europe).png",
      alt: "Jade Cocoon: Story of the Tamamayu (screenshot)",
      credit: "Libretro",
    },
  ],
};
