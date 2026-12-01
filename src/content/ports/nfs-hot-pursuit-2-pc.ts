import type { Port } from "@/lib/ports/schema";

export const nfsHotPursuit2Pc: Port = {
  schema: "port",
  id: "nfs-hot-pursuit-2-pc",
  title: "Need for Speed: Hot Pursuit 2 (PC)",
  game: "Need for Speed: Hot Pursuit 2",
  developers: ["ZloiKILLER"],
  publisher: "Electronic Arts",
  originalYear: 2002,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.17", date: "2026-11-28" },
  sources: ["https://github.com/ZloiKILLER/nfshp2-port-win"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 2"],
  summary:
    "Need for Speed: Hot Pursuit 2 is a 2002 racing game developed by EA Black Box and published by Electronic Arts. It focuses on police chases and exotic cars.",
  summaryEs:
    "Need for Speed: Hot Pursuit 2 es un juego de carreras de 2002 desarrollado por EA Black Box y publicado por Electronic Arts. Se centra en persecuciones policiales y coches exóticos.",
  notes: "Recompilation of the PS2 Black Box version for Windows. Requires your own copy.",
  notesEs: "Recompilación de la versión Black Box de PS2 para Windows. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/need-for-speed-hot-pursuit-2.svg",
    alt: "Need for Speed: Hot Pursuit 2 (generated cover)",
    credit: "OpenPortsGames",
  },
};
