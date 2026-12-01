import type { Port } from "@/lib/ports/schema";

export const ootHooklink: Port = {
  schema: "port",
  id: "oot-hooklink",
  title: "Ocarina of Time (HookLink)",
  game: "The Legend of Zelda: Ocarina of Time",
  developers: ["dsi-hub"],
  publisher: "Nintendo",
  originalYear: 2026,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ios", "macos"],
  status: "beta",
  release: { version: "5.0", date: "2026-11-28" },
  sources: ["https://github.com/dsi-hub/HookLink"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo Switch 2"],
  summary:
    "The Legend of Zelda: Ocarina of Time is the 2026 Switch 2 remake of the Nintendo 64 classic. Link travels through time to stop Ganondorf and save Hyrule.",
  summaryEs:
    "The Legend of Zelda: Ocarina of Time es el remake de 2026 para Switch 2 del clásico de Nintendo 64. Link viaja en el tiempo para detener a Ganondorf y salvar Hyrule.",
  notes:
    "HookLink runs the Switch 2 remake on iPhone, built on your Mac from your own copy of the game.",
  notesEs:
    "HookLink ejecuta el remake de Switch 2 en iPhone, compilado en tu Mac desde tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/the-legend-of-zelda-ocarina-of-time.svg",
    alt: "The Legend of Zelda: Ocarina of Time (generated cover)",
    credit: "OpenPortsGames",
  },
};
