import type { Port } from "@/lib/ports/schema";

export const castlevaniaDawnOfSorrowRecomp: Port = {
  schema: "port",
  id: "castlevania-dawn-of-sorrow-recomp",
  title: "Castlevania: Dawn of Sorrow (Recomp)",
  game: "Castlevania: Dawn of Sorrow",
  developers: ["Neguchads"],
  publisher: "Konami",
  originalYear: 2005,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.4.1", date: "2026-12-02" },
  sources: ["https://github.com/Neguchads/cdos-nintendods-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo DS"],
  summary:
    "Castlevania: Dawn of Sorrow is a 2005 action-adventure game developed and published by Konami for the Nintendo DS. Soma Cruz returns to fight a new cult.",
  summaryEs:
    "Castlevania: Dawn of Sorrow es un juego de acción y aventura de 2005 desarrollado y publicado por Konami para Nintendo DS. Soma Cruz regresa para luchar contra un nuevo culto.",
  notes:
    "Static AOT recompilation with D3D12/Vulkan shaders and an in-memory PT-BR patch. Requires your own ROM.",
  notesEs:
    "Recompilación estática AOT con shaders D3D12/Vulkan y parche PT-BR en memoria. Requiere tu propia ROM.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Boxarts/Castlevania%20-%20Dawn%20of%20Sorrow%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Castlevania: Dawn of Sorrow (box art)",
    credit: "libretro",
  },
};
