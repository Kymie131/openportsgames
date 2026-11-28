import type { Port } from "@/lib/ports/schema";

export const echora: Port = {
  schema: "port",
  id: "echora",
  title: "Echora",
  game: "The Legend of Zelda: Ocarina of Time",
  developers: ["Mars7x"],
  publisher: "Nintendo",
  originalYear: 2026,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["linux"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Mars7x/echora"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  wip: true,
  addedAt: "2026-11-28",
  originalSystems: ["Nintendo Switch 2"],
  summary:
    "The Legend of Zelda: Ocarina of Time is the 2026 Switch 2 remake of the Nintendo 64 classic. Link travels through time to stop Ganondorf and save Hyrule.",
  summaryEs:
    "The Legend of Zelda: Ocarina of Time es el remake de 2026 para Switch 2 del clásico de Nintendo 64. Link viaja en el tiempo para detener a Ganondorf y salvar Hyrule.",
  notes:
    "Experimental native recompilation written in Rust. It translates the whole game (17.6 million instructions) and reaches the first 3D scene at about 23 FPS, but can hang, crash or render incorrectly. The game currently runs only on Linux and there is no release yet.",
  notesEs:
    "Recompilación nativa experimental escrita en Rust. Traduce el juego completo (17,6 millones de instrucciones) y llega a la primera escena 3D a unos 23 FPS, pero puede colgarse, fallar o renderizar mal. De momento solo funciona en Linux y no hay release.",
  cover: {
    src: "https://openportsgames.com/covers/boxart/hookshot.jpg",
    alt: "The Legend of Zelda: Ocarina of Time (Nintendo Switch 2 box art)",
    credit: "Box art",
  },
};
