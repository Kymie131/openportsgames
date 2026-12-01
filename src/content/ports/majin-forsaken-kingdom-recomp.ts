import type { Port } from "@/lib/ports/schema";

export const majinForsakenKingdomRecomp: Port = {
  schema: "port",
  id: "majin-forsaken-kingdom-recomp",
  title: "Majin and the Forsaken Kingdom (Recomp)",
  game: "Majin and the Forsaken Kingdom",
  developers: ["kelvynzucco"],
  publisher: "Bandai Namco Games",
  originalYear: 2010,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.1.5", date: "2026-11-24" },
  sources: ["https://github.com/kelvynzucco/majistic-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "Majin and the Forsaken Kingdom is a 2010 action-adventure game developed by Game Republic and published by Bandai Namco Games. A boy and a giant creature restore a cursed kingdom.",
  summaryEs:
    "Majin and the Forsaken Kingdom es un juego de acción y aventura de 2010 desarrollado por Game Republic y publicado por Bandai Namco Games. Un chico y una criatura gigante restauran un reino maldito.",
  notes: "Native Windows recompilation with Vulkan, 60 FPS and 4K support. Requires your own copy.",
  notesEs:
    "Recompilación nativa para Windows con Vulkan, 60 FPS y soporte 4K. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/majin-and-the-forsaken-kingdom.svg",
    alt: "Majin and the Forsaken Kingdom (generated cover)",
    credit: "OpenPortsGames",
  },
};
