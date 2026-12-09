import type { Port } from "@/lib/ports/schema";

export const starWarsObiWanPcPort: Port = {
  schema: "port",
  id: "star-wars-obi-wan-pc-port",
  title: "Star Wars: Obi-Wan (PC port)",
  game: "Star Wars: Obi-Wan",
  developers: ["The128ReBits"],
  publisher: "LucasArts",
  originalYear: 2001,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.5.1", date: "2026-12-08" },
  sources: ["https://github.com/The128ReBits/obiwan-pc-port"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox"],
  summary:
    "Star Wars: Obi-Wan is a 2001 action-adventure video game published by LucasArts for Xbox.",
  summaryEs: "Star Wars: Obi-Wan es un videojuego de acción y aventura de 2001 publicado por LucasArts para Xbox.",
  notes: "Fan-made source port of Star Wars: Obi-Wan. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: port del código fuente de Star Wars: Obi-Wan. Requiere tu propia copia del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/95/Star_Wars_Obi_Wan_x-box_cover.jpg",
    alt: "Star Wars: Obi-Wan (box art)",
    credit: "Wikipedia",
  },
};
