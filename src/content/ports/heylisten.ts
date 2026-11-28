import type { Port } from "@/lib/ports/schema";

export const heylisten: Port = {
  schema: "port",
  id: "heylisten",
  title: "HeyListen",
  game: "The Legend of Zelda: Ocarina of Time",
  developers: ["Sacrappy"],
  publisher: "Nintendo",
  originalYear: 2026,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "0.4.3", date: "2026-11-20" },
  sources: ["https://github.com/Sacrappy/HeyListen"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-28",
  originalSystems: ["Nintendo Switch 2"],
  summary:
    "The Legend of Zelda: Ocarina of Time is the 2026 Switch 2 remake of the Nintendo 64 classic. Link travels through time to stop Ganondorf and save Hyrule.",
  summaryEs:
    "The Legend of Zelda: Ocarina of Time es el remake de 2026 para Switch 2 del clásico de Nintendo 64. Link viaja en el tiempo para detener a Ganondorf y salvar Hyrule.",
  notes:
    "Performance-focused fork of Hookshot. It builds the Switch 2 remake from your own copy and renders through Vulkan on Windows and Linux; latest stable release v0.4.3, with v0.4.4 test builds available. Tested mainly on NVIDIA, so AMD/Intel and Steam Deck feedback is still needed.",
  notesEs:
    "Fork de Hookshot centrado en rendimiento. Compila el remake de Switch 2 desde tu propia copia y renderiza con Vulkan en Windows y Linux; última release estable v0.4.3, con builds de prueba v0.4.4. Probado sobre todo en NVIDIA, así que aún falta feedback de AMD/Intel y Steam Deck.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Sacrappy/HeyListen/releases/download/v0.4.3/HeyListen-v0.4.3-Windows-x64.zip",
    },
    {
      label: "Linux",
      url: "https://github.com/Sacrappy/HeyListen/releases/download/v0.4.3/HeyListen-v0.4.3-Linux-x64.AppImage",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/boxart/hookshot.jpg",
    alt: "The Legend of Zelda: Ocarina of Time (Nintendo Switch 2 box art)",
    credit: "Box art",
  },
};
