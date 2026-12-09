import type { Port } from "@/lib/ports/schema";

export const genmaOnimushaRecomp: Port = {
  schema: "port",
  id: "genma-onimusha-recomp",
  title: "Genma Onimusha (PC)",
  game: "Genma Onimusha",
  developers: ["rafaelkenedy"],
  publisher: "Capcom",
  originalYear: 2002,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.6.1", date: "2026-10-30" },
  sources: ["https://github.com/rafaelkenedy/genma-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox"],
  summary:
    "Genma Onimusha is a 2002 action-adventure game developed and published by Capcom for the Xbox. It is an enhanced version of Onimusha: Warlords with new enemies and areas.",
  summaryEs:
    "Genma Onimusha es un juego de acción y aventura de 2002 desarrollado y publicado por Capcom para Xbox. Es una versión ampliada de Onimusha: Warlords con nuevos enemigos y zonas.",
  notes:
    "Static recompilation of the Xbox version for Windows. Requires your own copy of the game.",
  notesEs:
    "Recompilación estática de la versión de Xbox para Windows. Requiere tu propia copia del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Boxarts/Genma%20Onimusha%20(USA).png",
    alt: "Genma Onimusha (box art)",
    credit: "libretro",
  },
};
