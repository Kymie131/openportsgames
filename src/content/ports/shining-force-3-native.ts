import type { Port } from "@/lib/ports/schema";

export const shiningForce3Native: Port = {
  schema: "port",
  id: "shining-force-3-native",
  title: "Shining Force III (Native)",
  game: "Shining Force III",
  developers: ["mattkuhnQAAI"],
  publisher: "Sega",
  originalYear: 1997,
  portType: "recompilation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "beta",
  release: { version: "0.9.2", date: "2026-11-18" },
  sources: ["https://github.com/mattkuhnQAAI/sfiii-native"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Sega Saturn"],
  summary:
    "Shining Force III is a 1997 tactical role-playing game developed by Camelot and published by Sega for the Sega Saturn. It spans three scenarios with turn-based battles.",
  summaryEs:
    "Shining Force III es un juego de rol táctico de 1997 desarrollado por Camelot y publicado por Sega para Sega Saturn. Abarca tres escenarios con batallas por turnos.",
  notes:
    "Experimental native port of Saturn Scenarios 1–3 with widescreen, controller and save support for Windows, Linux and Apple Silicon. Requires your own disc.",
  notesEs:
    "Port nativo experimental de los escenarios 1–3 de Saturn con pantalla ancha, mando y guardado para Windows, Linux y Apple Silicon. Requiere tu propio disco.",
  cover: {
    src: "https://openportsgames.com/covers/generated/shining-force-iii.svg",
    alt: "Shining Force III (generated cover)",
    credit: "OpenPortsGames",
  },
};
