import type { Port } from "@/lib/ports/schema";

export const killerInstinctGoldRecomp: Port = {
  schema: "port",
  id: "killer-instinct-gold-recomp",
  title: "Killer Instinct Gold (Recomp)",
  game: "Killer Instinct Gold",
  developers: ["geno55"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.4.1", date: "2026-11-15" },
  sources: ["https://github.com/geno55/kigold-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo 64"],
  summary:
    "Killer Instinct Gold is a 1996 fighting game developed by Rare and published by Nintendo for the Nintendo 64. It is an enhanced version of Killer Instinct 2.",
  summaryEs:
    "Killer Instinct Gold es un juego de lucha de 1996 desarrollado por Rare y publicado por Nintendo para Nintendo 64. Es una versión mejorada de Killer Instinct 2.",
  notes:
    "Static recompilation for Windows built on N64Recomp, N64ModernRuntime and RT64. Requires your own ROM.",
  notesEs:
    "Recompilación estática para Windows basada en N64Recomp, N64ModernRuntime y RT64. Requiere tu propia ROM.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/da/Killer_Instinct_Gold_cover_art.jpg",
    alt: "Killer Instinct Gold (box art)",
    credit: "Wikipedia",
  },
};
