import type { Port } from "@/lib/ports/schema";

export const gtiClubCorsoItalianoRecomp: Port = {
  schema: "port",
  id: "gti-club-corso-italiano-recomp",
  title: "GTI Club: Corso Italiano (Recomp)",
  game: "GTI Club: Corso Italiano",
  developers: ["Spita90"],
  publisher: "Konami",
  originalYear: 2006,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos", "android"],
  status: "beta",
  release: { version: "0.24.10", date: "2026-12-16" },
  sources: ["https://github.com/spita90/konami-viper-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Arcade"],
  summary:
    "GTI Club: Corso Italiano is a 2006 arcade racing game developed and published by Konami. It is the sequel to GTI Club and races through an Italian city.",
  summaryEs:
    "GTI Club: Corso Italiano es un juego de carreras arcade de 2006 desarrollado y publicado por Konami. Es la secuela de GTI Club y recorre una ciudad italiana.",
  notes:
    "Static recompilation of Konami Viper arcade games, including GTI Club 2 and Thrill Drive 2, for Windows, Linux, macOS and Android. No game data included.",
  notesEs:
    "Recompilación estática de juegos arcade de Konami Viper, incluidos GTI Club 2 y Thrill Drive 2, para Windows, Linux, macOS y Android. No incluye datos del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/gti-club-corso-italiano.svg",
    alt: "GTI Club: Corso Italiano (generated cover)",
    credit: "OpenPortsGames",
  },
};
