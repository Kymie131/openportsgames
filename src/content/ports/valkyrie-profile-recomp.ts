import type { Port } from "@/lib/ports/schema";

export const valkyrieProfileRecomp: Port = {
  schema: "port",
  id: "valkyrie-profile-recomp",
  title: "Valkyrie Profile Recompiled",
  game: "Valkyrie Profile",
  developers: ["alexbeavs"],
  publisher: "Enix",
  originalYear: 1999,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.3", date: "2026-09-05" },
  sources: ["https://github.com/alexbeavs-ps1-ports/valkyrie-profile-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Valkyrie Profile or Valkyrie is a series of role-playing video games created by Masaki Norimoto and Yoshiharu Gotanda, primarily developed by tri-Ace and published by Square Enix. The series is notable for featuring elements from Norse mythology.",
  summaryEs: "Valkyrie Profile es un videojuego de rol.",
  notes:
    "Recompilation of Valkyrie Profile (PS1, USA SLUS-01156) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Valkyrie Profile (PS1, USA SLUS-01156) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/valkyrie-profile-recomp/releases/download/v0.1.3/valkyrie-profile-recomp-0.1.3-windows-x64.zip",
      size: "28.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/valkyrie-profile-recomp/releases/download/v0.1.3/valkyrie-profile-recomp-0.1.3-linux-x64.zip",
      size: "26.5 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/valkyrie-profile-recomp/releases/download/v0.1.3/valkyrie-profile-recomp-0.1.3-macos-x64.zip",
      size: "25.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/valkyrie-profile-recomp/releases/download/v0.1.3/valkyrie-profile-recomp-0.1.3-macos-arm64.zip",
      size: "25.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Valkyrie%20Profile%20(USA).png",
      alt: "Valkyrie Profile gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Valkyrie%20Profile%20(Japan)%20(Rev%201).png",
    alt: "Valkyrie Profile (box art)",
    credit: "Box art",
  },
};
