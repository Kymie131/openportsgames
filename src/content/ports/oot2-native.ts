import type { Port } from "@/lib/ports/schema";

export const oot2Native: Port = {
  schema: "port",
  id: "oot2-native",
  title: "oot2-native",
  game: "The Legend of Zelda: Ocarina of Time",
  developers: ["RealZotto"],
  publisher: "Nintendo",
  originalYear: 2026,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/RealZotto/oot2-native"],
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
    "Static recompilation of the Switch 2 remake for Windows, with an NVN2 front end and Vulkan renderer. Developer preview: it boots the game and reaches the title screen on a null graphics back end, but the Vulkan path has no window yet, so it is not playable. No release yet.",
  notesEs:
    "Recompilación estática del remake de Switch 2 para Windows, con front end NVN2 y renderizador Vulkan. Vista previa para desarrolladores: arranca el juego y llega al menú de título con un backend gráfico nulo, pero la ruta Vulkan aún no tiene ventana, así que no es jugable. Sin release todavía.",
  cover: {
    src: "https://openportsgames.com/covers/boxart/hookshot.jpg",
    alt: "The Legend of Zelda: Ocarina of Time (Nintendo Switch 2 box art)",
    credit: "Box art",
  },
};
