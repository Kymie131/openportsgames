import type { Port } from "@/lib/ports/schema";

export const aceCombat3ElectrosphereRecomp: Port = {
  schema: "port",
  id: "ace-combat-3-electrosphere-recomp",
  title: "Ace Combat 3: Electrosphere (Japan) Recompiled",
  game: "Ace Combat 3: Electrosphere",
  developers: ["alexbeavs"],
  publisher: "Namco",
  originalYear: 1999,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.3.8", date: "2026-11-15" },
  sources: ["https://github.com/alexbeavs-ps1-ports/ace-combat-3-electrosphere-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  region: "Japan",
  summary: "Ace Combat 3: Electrosphere is a 1999 combat flight simulation game by Namco for the PlayStation. The third game in the Ace Combat franchise, it was released in Japan on May 27, 1999, and internationally the following year. Players fly fighter aircraft and must complete a variety of mission objectives, such as destroying squadrons of enemy planes or protecting a base from an invading unit.",
  summaryEs: "Ace Combat 3: Electrosphere es un videojuego de simulador de vuelo de combate desarrollado y publicado por Namco para PlayStation. Fue lanzado en Japón en 1999 y en Europa y Norteamérica en 2000. El tercero de la serie Ace Combat de la compañía, Electrosphere presenta una estética más futurista en comparación con el tema moderno de sus predecesores. Los jugadores controlan uno de varios tipos diferentes de aviones y deben completar varios objetivos de la misión, como destruir una flota de enemigos o proteger una base del fuego enemigo.",
  notes:
    "Recompilation of Ace Combat 3: Electrosphere (PS1, Japan SLPS-02020 / SLPS-02021) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Ace Combat 3: Electrosphere (PS1, Japan SLPS-02020 / SLPS-02021) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/ace-combat-3-electrosphere-recomp/releases/download/v0.3.6/Ace-Combat-3-Electrosphere-Japan-Recomp-0.3.6-windows-x64.zip",
      size: "28.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/ace-combat-3-electrosphere-recomp/releases/download/v0.3.6/Ace-Combat-3-Electrosphere-Japan-Recomp-0.3.6-linux-x64.zip",
      size: "26.7 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/ace-combat-3-electrosphere-recomp/releases/download/v0.3.6/Ace-Combat-3-Electrosphere-Japan-Recomp-0.3.6-macos-x64.zip",
      size: "24.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/ace-combat-3-electrosphere-recomp/releases/download/v0.3.6/Ace-Combat-3-Electrosphere-Japan-Recomp-0.3.6-macos-arm64.zip",
      size: "24.6 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Ace%20Combat%203%20-%20Electrosphere%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Ace Combat 3: Electrosphere (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Snaps/Ace%20Combat%203%20-%20Electrosphere%20(Europe)%20(En,Fr,De,Es,It).png",
      alt: "Ace Combat 3: Electrosphere (screenshot)",
      credit: "Libretro",
    },
  ],
};
