import type { Port } from "@/lib/ports/schema";

export const shadowOfRomeRecomp: Port = {
  schema: "port",
  id: "shadow-of-rome-recomp",
  title: "Shadow of Rome (Recomp)",
  game: "Shadow of Rome",
  developers: ["Korvonordico"],
  publisher: "Capcom",
  originalYear: 2005,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "2.9.5", date: "2026-11-18" },
  sources: ["https://github.com/Korvonordico/shadow-of-rome-recompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 2"],
  summary:
    "Shadow of Rome is a 2005 action-adventure game developed and published by Capcom for PlayStation 2. It mixes gladiatorial combat with stealth and investigation in ancient Rome.",
  summaryEs:
    "Shadow of Rome es un juego de acción y aventura de 2005 desarrollado y publicado por Capcom para PlayStation 2. Mezcla combate de gladiadores con sigilo e investigación en la antigua Roma.",
  notes:
    "Unofficial Windows recompilation with 60 FPS, up to 8x resolution, 16:9/21:9 and a wider field of view. Requires your own disc.",
  notesEs:
    "Recompilación no oficial para Windows con 60 FPS, hasta 8x resolución, 16:9/21:9 y mayor campo de visión. Requiere tu propio disco.",
  cover: {
    src: "https://openportsgames.com/covers/generated/shadow-of-rome.svg",
    alt: "Shadow of Rome (generated cover)",
    credit: "OpenPortsGames",
  },
};
