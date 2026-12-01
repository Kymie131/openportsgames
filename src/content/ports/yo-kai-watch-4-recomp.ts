import type { Port } from "@/lib/ports/schema";

export const yoKaiWatch4Recomp: Port = {
  schema: "port",
  id: "yo-kai-watch-4-recomp",
  title: "Yo-kai Watch 4++ Recomp",
  game: "Yo-kai Watch 4",
  developers: ["ILFforever"],
  publisher: "Level-5",
  originalYear: 2019,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "2.3.1", date: "2026-11-28" },
  sources: ["https://github.com/ILFforever/YW4Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Yo-kai Watch 4 is a 2019 role-playing game developed and published by Level-5. It follows Nate and his friends as they travel between the human world and the Yo-kai world to solve a mystery.",
  summaryEs:
    "Yo-kai Watch 4 es un juego de rol de 2019 desarrollado y publicado por Level-5. Sigue a Nate y sus amigos mientras viajan entre el mundo humano y el mundo Yo-kai para resolver un misterio.",
  notes:
    "Static recompilation of the Switch release (update 2.2.0) for Windows and Linux. It adds 4K, ultrawide, DLSS/FSR/XeSS, frame generation, keyboard and mouse, online play and mod support. Requires your own game dump.",
  notesEs:
    "Recompilación estática de la versión de Switch (actualización 2.2.0) para Windows y Linux. Añade 4K, ultrapanorámico, DLSS/FSR/XeSS, generación de frames, teclado y ratón, juego online y soporte de mods. Requiere tu propio dump del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/yo-kai-watch-4.svg",
    alt: "Yo-kai Watch 4 (generated cover)",
    credit: "OpenPortsGames",
  },
};
