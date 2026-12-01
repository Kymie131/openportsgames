import type { Port } from "@/lib/ports/schema";

export const mabecGamesIss2000Recomp: Port = {
  schema: "port",
  id: "mabec-games-iss2000-recomp",
  title: "ISS 2000 Recomp",
  game: "International Superstar Soccer 2000",
  developers: ["Mabec-games"],
  publisher: "Konami",
  originalYear: 2000,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "1.2", date: "2026-10-18" },
  sources: ["https://github.com/Mabec-games/iss2000-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  summary: "International Superstar Soccer 2000 is a 2000 football game developed and published by Konami for the Nintendo 64.",
  summaryEs: "International Superstar Soccer 2000 es un juego de fútbol de 2000 desarrollado y publicado por Konami para Nintendo 64.",  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Mabec-games/iss2000-recomp/releases/download/v1.4/Mabecs_ISS2000_Widescreen-Windows-x64.zip",
      size: "19.9 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/Mabec-games/iss2000-recomp/releases/download/v1.4/Mabecs_ISS2000_Widescreen-x86_64.AppImage",
      size: "12.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Mabec-games/iss2000-recomp/HEAD/docs/screenshot-international-cup.jpg",
      alt: "International Superstar Soccer 2000 port screenshot",
      credit: "Mabec-games/iss2000-recomp",
    },
    {
      src: "https://raw.githubusercontent.com/Mabec-games/iss2000-recomp/HEAD/docs/screenshot-player-detail.jpg",
      alt: "International Superstar Soccer 2000 port screenshot",
      credit: "Mabec-games/iss2000-recomp",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/5c/International_Superstar_Soccer_2000_Coverart.png",
    alt: "International Superstar Soccer 2000 (box art)",
    credit: "Wikipedia",
  },
  notes: "Mabecs International Superstar Soccer 2000: static recompilation by Mabec-games for Windows, Linux. Bring your own copy of the game.",
  notesEs: "Mabecs International Superstar Soccer 2000: recompilación estática de Mabec-games para Windows, Linux. Aporta tu propia copia del juego.",
};
