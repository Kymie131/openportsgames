import type { Port } from "@/lib/ports/schema";

export const finalFantasyTacticsAdvanceRecomp: Port = {
  schema: "port",
  id: "final-fantasy-tactics-advance-recomp",
  title: "FFTARecomp",
  game: "Final Fantasy Tactics Advance",
  developers: ["Jorge262007"],
  publisher: "Square Enix",
  originalYear: 2003,
  portType: "recompilation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux"],
  status: "beta",
  release: { version: "3.1", date: "2026-11-01" },
  sources: ["https://github.com/Jorge262007/FFTARecomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  downloads: [
    {
      label: "Linux x64",
      url: "https://github.com/Jorge262007/FFTARecomp/releases/download/3.1/FFTARecomp-linux-x86_64.tar.gz",
      size: "14.2 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/Jorge262007/FFTARecomp/releases/download/3.1/FFTARecomp-SteamDeck-linux-x86_64.tar.gz",
      size: "14.1 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/Jorge262007/FFTARecomp/releases/download/3.1/FFTARecomp-windows-x86_64.zip",
      size: "10.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Final%20Fantasy%20Tactics%20Advance%20(USA).png",
      alt: "Final Fantasy Tactics Advance gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/c/c4/FinalFantasyTacticsAdvanceGBACoverArtUS.jpg",
    alt: "Final Fantasy Tactics Advance (box art)",
    credit: "Wikipedia",
  },
  summary: "Final Fantasy Tactics Advance is a 2003 tactical role-playing game developed by Square for the Game Boy Advance, and published by Square in Japan and Nintendo internationally. A successor to Final Fantasy Tactics (1997), the story follows the trials of some children from the town of St. Ivalice after a magical book transforms their home into a fantasy realm of the same name. Gameplay has player teams fighting in turn-based combat on a grid, with units using a themed Job system. A new feature is a \"Law\" system, which places random limitations on player action during battles.",
  summaryEs: "Final Fantasy Tactics Advance es un videojuego desarrollado por Square Enix en 2003 para la consola Game Boy Advance. Este juego es un spin-off de la popular serie Final Fantasy y, al igual que el videojuego de 1997 Final Fantasy Tactics para PlayStation, cambia el estilo original de la serie para embarcarse a un género más táctico. El jugador dirige a un clan con diferentes miembros y controla sus acciones en unos escenarios distribuidos por casillas.",
  notes: "Final Fantasy Tactics Advance (GBA, 2003) running natively on Windows PC, Linux PC and Steam Deck, with widescreen, video/audio options and a one-click installer. Latest release: v2.0.",
  notesEs: "Final Fantasy Tactics Advance (GBA, 2003) nativo en PC Windows, Linux y Steam Deck, con widescreen, opciones de vídeo/audio e instalador de un clic. Última release: v2.0.",
};
