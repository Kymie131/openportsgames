import type { Port } from "@/lib/ports/schema";

export const spicywondaCastlevaniaChroniclesRecomp: Port = {
  schema: "port",
  id: "spicywonda-castlevania-chronicles-recomp",
  title: "Castlevania Chronicles",
  game: "Castlevania Chronicles",
  developers: ["Spicywonda"],
  publisher: "Konami",
  originalYear: 1993,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "macos"],
  status: "beta",
  release: { version: "0.3.10", date: "2026-10-12" },
  sources: ["https://github.com/Spicywonda/castlevania-chronicles-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  summary: "Castlevania Chronicles is a 2001 platform game developed by Konami Computer Entertainment Tokyo and published by Konami for the PlayStation. It includes two distinct game modes: Original Mode and Arrange Mode. Original Mode is a direct port of the 1993 game Akumajō Dracula for the X68000 home computer. This version of Akumajō Dracula is itself a remake of the original Castlevania, which was released for the Nintendo Entertainment System in 1986. Players control Simon Belmont, a vampire hunter who has entered Dracula's castle to defeat him and save Transylvania.",
  summaryEs: "Castlevania Chronicles es un videojuego producido por Konami para la Sharp X68000. En su formato original de 2 discos floppy, el juego nunca fue lanzado a la venta fuera de Japón ya que la X68000 era una producto exclusivo del mercado japonés. Fue nombrado no oficialmente como Akumajō Dracula X68000\" y \"Castlevania X68000\".",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Spicywonda/castlevania-chronicles-recomp/releases/download/v0.3.10/CastlevaniaChronicles-0.3.10-win-x64.zip",
      size: "93.9 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/Spicywonda/castlevania-chronicles-recomp/releases/download/v0.3.10/CastlevaniaChronicles-0.3.10-osx-arm64.zip",
      size: "91.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Castlevania%20Chronicles%20(USA).png",
      alt: "Castlevania Chronicles gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Castlevania%20Chronicles%20(USA).png",
    alt: "Castlevania Chronicles (box art)",
    credit: "libretro",
  },
  notes: "Castlevania Chronicles: static recompilation by Spicywonda for Windows, macOS. Bring your own copy of the game.",
  notesEs: "Castlevania Chronicles: recompilación estática de Spicywonda para Windows, macOS. Aporta tu propia copia del juego.",
};
