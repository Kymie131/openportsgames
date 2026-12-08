import type { Port } from "@/lib/ports/schema";

export const luigiSMansion3HotelLuigi: Port = {
  schema: "port",
  id: "luigi-s-mansion-3-hotel-luigi",
  title: "Luigi's Mansion 3 (Hotel Luigi)",
  game: "Luigi's Mansion 3",
  developers: ["Zexyen"],
  publisher: "Nintendo",
  originalYear: 2019,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.27", date: "2026-12-08" },
  sources: ["https://github.com/Zexyen/Hotel-Luigi"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Luigi's Mansion 3 is a 2019 action-adventure video game published by Nintendo for Nintendo Switch.",
  summaryEs: "Luigi's Mansion 3 es un videojuego de acción y aventura de 2019 publicado por Nintendo para Nintendo Switch.",
  notes: "Fan-made recompilation of Luigi's Mansion 3. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Luigi's Mansion 3. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/luigi-s-mansion-3.svg",
    alt: "Luigi's Mansion 3 (generated cover)",
    credit: "OpenPortsGames",
  },
};
