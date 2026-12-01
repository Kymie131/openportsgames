import type { Port } from "@/lib/ports/schema";

export const unrealChampionship2Recomp: Port = {
  schema: "port",
  id: "unreal-championship-2-recomp",
  title: "Unreal Championship 2 (Recomp)",
  game: "Unreal Championship 2: The Liandri Conflict",
  developers: ["ClydeyEXE"],
  publisher: "Midway Games",
  originalYear: 2005,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3.0", date: "2026-11-07" },
  sources: ["https://github.com/ClydeyEXE/uc2-recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox"],
  summary:
    "Unreal Championship 2: The Liandri Conflict is a 2005 first-person shooter developed by Epic Games and published by Midway Games for the Xbox. It mixes shooting with melee combat.",
  summaryEs:
    "Unreal Championship 2: The Liandri Conflict es un shooter en primera persona de 2005 desarrollado por Epic Games y publicado por Midway Games para Xbox. Mezcla disparos con combate cuerpo a cuerpo.",
  notes: "Static recompilation of the Xbox game for Windows. Requires your own copy.",
  notesEs: "Recompilación estática del juego de Xbox para Windows. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/unreal-championship-2-the-liandri-conflict.svg",
    alt: "Unreal Championship 2: The Liandri Conflict (generated cover)",
    credit: "OpenPortsGames",
  },
};
