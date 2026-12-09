import type { Port } from "@/lib/ports/schema";

export const astroBotPc: Port = {
  schema: "port",
  id: "astro-bot-pc",
  title: "Astro Bot (PC)",
  game: "Astro Bot",
  developers: ["imnotsharingmyname"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 2024,
  portType: "runtime-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "1.2.33", date: "2026-11-29" },
  sources: ["https://github.com/imnotsharingmyname/pcportastrobot"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 5"],
  summary:
    "Astro Bot is a 2024 platformer developed by Team Asobi and published by Sony Interactive Entertainment for PlayStation 5. Astro explores themed galaxies to rescue his crew and rebuild the mothership.",
  summaryEs:
    "Astro Bot es un plataformas de 2024 desarrollado por Team Asobi y publicado por Sony Interactive Entertainment para PlayStation 5. Astro explora galaxias temáticas para rescatar a su tripulación y reconstruir la nave nodriza.",
  notes:
    "Native PC port of the PS5 version (PPSA21567, v01.019.000). It relinks the game's x86-64 code through AnyPS5, translates PS5 graphics to Vulkan, and adds DLSS/FSR, frame generation, Reflex, ultrawide and controller support. No game files included.",
  notesEs:
    "Port nativo para PC de la versión de PS5 (PPSA21567, v01.019.000). Reenlaza el código x86-64 del juego mediante AnyPS5, traduce los gráficos de PS5 a Vulkan y añade DLSS/FSR, generación de frames, Reflex, ultrapanorámico y soporte de mando. No incluye archivos del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a9/Astro_Bot_cover_art.jpg",
    alt: "Astro Bot (box art)",
    credit: "Wikipedia",
  },
};
