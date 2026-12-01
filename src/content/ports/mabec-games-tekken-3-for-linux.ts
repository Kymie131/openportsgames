import type { Port } from "@/lib/ports/schema";

export const mabecGamesTekken3ForLinux: Port = {
  schema: "port",
  id: "mabec-games-tekken-3-for-linux",
  title: "Tekken 3",
  game: "Tekken 3",
  developers: ["Mabec-games"],
  publisher: "Namco",
  originalYear: 1998,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "1.0", date: "2026-10-21" },
  sources: ["https://github.com/Mabec-games/Tekken-3-for-Linux"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/Mabec-games/Tekken-3-for-Linux/releases/download/v1.0/Tekken_3_for_Linux-x86_64.AppImage",
      size: "77.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Mabec-games/Tekken-3-for-Linux/HEAD/img/Screenshot_20261021_072534.png",
      alt: "Tekken 3 port screenshot",
      credit: "Mabec-games/Tekken-3-for-Linux",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/7d/Tekken_3_flyer.jpg",
    alt: "Tekken 3 (box art)",
    credit: "Wikipedia",
  },
  summary: "Tekken 3 (鉄拳3) is a 1997 fighting game developed and published by Namco. It is the third installment in the Tekken series and the first game built on the Namco System 12 arcade hardware. The game takes place nineteen years after Tekken 2 (1995) and features a largely new cast of characters, including the debut of several staple characters such as Jin Kazama, Ling Xiaoyu and Bryan Fury, and adds a sidestepping ability to every character. Tekken 3 was ported to the PlayStation in 1998 with additional content, including a beat 'em up mode called Tekken Force.",
  summaryEs: "Tekken 3 (鉄拳3) es la tercera entrega de Tekken, la popular serie de juegos de lucha. Fue el primer juego lanzado en el hardware del System 12 de Namco en 1997, aparte de ser la última entrega de Tekken para PlayStation. Fue lanzado para PlayStation en 1998 y en 2005 para PlayStation 2 como parte del Modo Historia del Arcade de Tekken 5.",
  notes: "Tekken 3: static recompilation by Mabec-games for Windows, Linux. Bring your own copy of the game.",
  notesEs: "Tekken 3: recompilación estática de Mabec-games para Windows, Linux. Aporta tu propia copia del juego.",
};
