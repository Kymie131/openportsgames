import type { Port } from "@/lib/ports/schema";

export const ootSwitch2Pc: Port = {
  schema: "port",
  id: "oot-switch2-pc",
  title: "The Legend of Zelda: Ocarina of Time (Switch 2, PC)",
  game: "The Legend of Zelda: Ocarina of Time",
  developers: ["NovaOOT"],
  publisher: "Nintendo",
  originalYear: 2026,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.11.3", date: "2026-11-20" },
  sources: ["https://github.com/NovaOOT/OOT-PC"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-18",
  originalSystems: ["Nintendo Switch 2"],
  summary:
    "The Legend of Zelda: Ocarina of Time is Nintendo's 1998 action-adventure classic. This port is based on the Switch 2 recompilation and adds a live debug menu.",
  summaryEs:
    "The Legend of Zelda: Ocarina of Time es el clásico de acción y aventura de Nintendo de 1998. Este port se basa en la recompilación de Switch 2 y añade un menú de depuración en vivo.",
  notes:
    "Native Windows port with Vulkan, save states, child/adult warps, fly/hover, collision and trigger viewers and a speedrun timer. Built from your own Switch 2 dump; latest release v0.11.3.",
  notesEs:
    "Port nativo para Windows con Vulkan, guardado de estados, teletransportes de niño/adulto, vuelo/hover, visores de colisión y disparadores y cronómetro de speedrun. Se compila desde tu propio dump de Switch 2; última release v0.11.3.",
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/57/The_Legend_of_Zelda_Ocarina_of_Time.jpg",
    alt: "The Legend of Zelda: Ocarina of Time (box art)",
    credit: "Wikipedia",
  },
};
