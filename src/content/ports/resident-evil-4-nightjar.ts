import type { Port } from "@/lib/ports/schema";

export const residentEvil4Nightjar: Port = {
  schema: "port",
  id: "resident-evil-4-nightjar",
  title: "Resident Evil 4 (Nightjar)",
  game: "Resident Evil 4",
  developers: ["st4rwhx"],
  publisher: "Capcom",
  originalYear: 2005,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/st4rwhx/Resident-Evil-4-Native-Port"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-02",
  originalSystems: ["GameCube"],
  summary:
    "Resident Evil 4 is a 2005 survival-horror shooter developed and published by Capcom. Leon Kennedy rescues the US president's daughter from a cult in rural Spain.",
  summaryEs:
    "Resident Evil 4 es un shooter de terror y supervivencia de 2005 desarrollado y publicado por Capcom. Leon Kennedy rescata a la hija del presidente de un culto en la España rural.",
  notes:
    "Nightjar is an experimental Android arm64 native port built from the game's decompilation. Requires your own disc.",
  notesEs:
    "Nightjar es un port nativo experimental para Android arm64 construido desde la descompilación del juego. Requiere tu propio disco.",
  cover: {
    src: "https://openportsgames.com/covers/generated/resident-evil-4.svg",
    alt: "Resident Evil 4 (generated cover)",
    credit: "OpenPortsGames",
  },
};
