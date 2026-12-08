import type { Port } from "@/lib/ports/schema";

export const residentEvilBiohazardVita: Port = {
  schema: "port",
  id: "resident-evil-biohazard-vita",
  title: "Resident Evil (biohazard-vita)",
  game: "Resident Evil",
  developers: ["KiddRwxSsj"],
  publisher: "Capcom",
  originalYear: 1996,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "psvita"],
  status: "beta",
  release: { version: "1.0", date: "2026-10-19" },
  sources: ["https://github.com/KiddRwxSsj/biohazard-vita"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation"],
  summary:
    "Resident Evil is a 1996 action-adventure video game published by Capcom for PlayStation.",
  summaryEs: "Resident Evil es un videojuego de acción y aventura de 1996 publicado por Capcom para PlayStation.",
  notes: "Fan-made decompilation of Resident Evil. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: descompilación de Resident Evil. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/resident-evil.svg",
    alt: "Resident Evil (generated cover)",
    credit: "OpenPortsGames",
  },
};
