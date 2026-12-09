import type { Port } from "@/lib/ports/schema";

export const fireEmblemFatesHaiku: Port = {
  schema: "port",
  id: "fire-emblem-fates-haiku",
  title: "Fire Emblem Fates (Haiku)",
  game: "Fire Emblem Fates",
  developers: ["tyle-beep"],
  publisher: "Nintendo",
  originalYear: 2015,
  portType: "recompilation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.4.3", date: "2026-11-30" },
  sources: ["https://github.com/tyle-beep/Haiku"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo 3DS"],
  summary:
    "Fire Emblem Fates is a 2015 tactical role-playing game developed by Intelligent Systems and published by Nintendo for the Nintendo 3DS. It follows Corrin in the kingdoms of Hoshido and Nohr.",
  summaryEs:
    "Fire Emblem Fates es un juego de rol táctico de 2015 desarrollado por Intelligent Systems y publicado por Nintendo para Nintendo 3DS. Sigue a Corrin en los reinos de Hoshido y Nohr.",
  notes:
    "Native Windows recompilation of Fire Emblem Fates Special Edition, including the US release and the European release in five languages. Built from your own dump.",
  notesEs:
    "Recompilación nativa para Windows de Fire Emblem Fates Special Edition, incluida la versión estadounidense y la europea en cinco idiomas. Se compila desde tu propio dump.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/1c/Fire_Emblem_Fates_special_edition_cover_art.jpg",
    alt: "Fire Emblem Fates (box art)",
    credit: "Wikipedia",
  },
};
