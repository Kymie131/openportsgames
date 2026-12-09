import type { Port } from "@/lib/ports/schema";

export const minicraftGba: Port = {
  schema: "port",
  id: "minicraft-gba",
  title: "Minicraft (GBA)",
  game: "Minicraft",
  developers: ["Vulcalien"],
  publisher: "Notch",
  originalYear: 2011,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: "2.0", date: "2026-02-19" },
  sources: ["https://github.com/Vulcalien/minicraft-gba"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Windows"],
  summary:
    "Minicraft is a 2D top-down action game designed and programmed by Markus Persson for the 22nd Ludum Dare in December 2011. The player gathers resources, crafts tools and explores a procedurally generated world.",
  summaryEs:
    "Minicraft es un juego de acción 2D visto desde arriba diseñado y programado por Markus Persson para la 22.ª Ludum Dare en diciembre de 2011. El jugador recoge recursos, fabrica herramientas y explora un mundo generado proceduralmente.",
  notes:
    "GBA demake that follows the original Minicraft rules. It shrinks the world to 112x112 tiles and caps entities, chests and inventory for the hardware, while adding a pause menu and save/load support.",
  notesEs:
    "Demake para GBA que sigue las reglas del Minicraft original. Reduce el mundo a 112x112 baldosas y limita entidades, cofres e inventario por el hardware, y añade menú de pausa y guardado/carga.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/commons/d/db/Minicraft_Title_Screen.png",
    alt: "Minicraft (box art)",
    credit: "Wikipedia",
  },
};
