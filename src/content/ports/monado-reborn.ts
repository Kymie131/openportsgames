import type { Port } from "@/lib/ports/schema";

export const monadoReborn: Port = {
  schema: "port",
  id: "monado-reborn",
  title: "Xenoblade Chronicles: Definitive Edition (Monado Reborn)",
  game: "Xenoblade Chronicles: Definitive Edition",
  developers: ["Ivanprestef2"],
  publisher: "Nintendo",
  originalYear: 2020,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "20.0.0", date: "2026-11-27" },
  sources: ["https://github.com/Ivanprestef2/Monado-Reborn"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Xenoblade Chronicles: Definitive Edition is a 2020 role-playing game developed by Monolith Soft and published by Nintendo for the Nintendo Switch. It expands the 2010 Wii game with a new epilogue and updated presentation.",
  summaryEs:
    "Xenoblade Chronicles: Definitive Edition es un juego de rol de 2020 desarrollado por Monolith Soft y publicado por Nintendo para Nintendo Switch. Amplía el juego de Wii de 2010 con un nuevo epílogo y una presentación actualizada.",
  notes:
    "Static recompilation of the Switch version with a Vulkan renderer, native Windows and Linux builds and enhancements. Requires your own game files.",
  notesEs:
    "Recompilación estática de la versión de Switch con renderizador Vulkan, builds nativas para Windows y Linux y mejoras. Requiere tus propios archivos del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/xenoblade-chronicles-definitive-edition.svg",
    alt: "Xenoblade Chronicles: Definitive Edition (generated cover)",
    credit: "OpenPortsGames",
  },
};
