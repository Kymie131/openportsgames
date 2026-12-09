import type { Port } from "@/lib/ports/schema";

export const starWarsMastersOfTerasKasiRecomp: Port = {
  schema: "port",
  id: "star-wars-masters-of-teras-kasi-recomp",
  title: "Masters of Teras Kasi Recompiled",
  game: "Star Wars: Masters of Teras Kasi",
  developers: ["PortsDR"],
  publisher: "LucasArts",
  originalYear: 1997,
  portType: "recompilation",
  genre: "fighting",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3.17", date: "2026-10-01" },
  sources: ["https://github.com/TechnicallyComputers/MastersOfTerasKasiRecomp"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  summary: "Star Wars: Masters of Teräs Käsi is a fighting game developed and published by LucasArts, which was released for the PlayStation in 1997. In the game's story, which is set in the Star Wars universe, the Emperor seeks retaliation for the destruction of the Death Star and recruits the mysterious Arden Lyn to battle in the art of Teräs Käsi, an unarmed combat discipline, against leaders of the Rebel Alliance. The game features Star Wars Legends characters, including the Emperor's Hand Mara Jade.",
  summaryEs: "Star Wars: Masters of Teras Kasi es un videojuego de lucha publicado por Lucasfilm Games en 1997.",
  notes: "PortsDR lists this recompilation without a public repository. Own the game to play it.",
  notesEs:
    "PortsDR lista esta recompilación sin repositorio público. Necesitas el juego para jugarla.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/TechnicallyComputers/MastersOfTerasKasiRecomp/releases/download/v0.3.17/motk-0.3.17-windows-x64.zip",
      size: "28.5 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Star%20Wars%20-%20Masters%20of%20Teras%20Kasi%20(Europe).png",
    alt: "Star Wars: Masters of Teras Kasi (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Star%20Wars%20-%20Masters%20of%20Teras%20Kasi%20(Europe).png",
      alt: "Star Wars: Masters of Teras Kasi (screenshot)",
      credit: "Libretro",
    },
  ],
};
