import type { Port } from "@/lib/ports/schema";

export const bourneConspiracyRecomp: Port = {
  schema: "port",
  id: "bourne-conspiracy-recomp",
  title: "The Bourne Conspiracy (Recomp)",
  game: "The Bourne Conspiracy",
  developers: ["thegh0sts"],
  publisher: "Sierra Entertainment",
  originalYear: 2008,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3.9", date: "2026-12-01" },
  sources: ["https://github.com/thegh0sts/bourne-conspiracy-x360-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "The Bourne Conspiracy is a 2008 action-adventure game developed by High Moon Studios and published by Sierra Entertainment. It adapts the Jason Bourne films with hand-to-hand combat and shooting.",
  summaryEs:
    "The Bourne Conspiracy es un juego de acción y aventura de 2008 desarrollado por High Moon Studios y publicado por Sierra Entertainment. Adapta las películas de Jason Bourne con combate cuerpo a cuerpo y disparos.",
  notes: "Windows recompilation of the Xbox 360 game. Requires your own copy.",
  notesEs: "Recompilación para Windows del juego de Xbox 360. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/the-bourne-conspiracy.svg",
    alt: "The Bourne Conspiracy (generated cover)",
    credit: "OpenPortsGames",
  },
};
