import type { Port } from "@/lib/ports/schema";

export const aegisWingXblaRecomp: Port = {
  schema: "port",
  id: "aegis-wing-xbla-recomp",
  title: "Aegis Wing (PC)",
  game: "Aegis Wing",
  developers: ["CaiusCodes"],
  publisher: "Microsoft Game Studios",
  originalYear: 2007,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.9.2", date: "2026-12-09" },
  sources: ["https://github.com/CaiusCodes/Aegis-Wing-XBLA-PC-Recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox 360"],
  summary: "Aegis Wing is a 2007 scrolling shooter video game developed by Carbonated Games and three independent Microsoft interns for the Xbox Live Arcade. The game was released worldwide on May 16, 2007, available free to all Xbox Live members in North America.",
  summaryEs: "Aegis Wing es un videojuego de disparos de desplazamiento lateral de 2007 desarrollado por Carbonated Games y tres becarios independientes de Microsoft para Xbox Live Arcade, publicado por Microsoft Game Studios. El juego se lanzó a nivel mundial el 16 de mayo de 2007 y estuvo disponible de forma gratuita para todos los miembros de Xbox Live en Norteamérica.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/CaiusCodes/Aegis-Wing-XBLA-PC-Recomp/releases/download/v0.9/Aegis-Wing-XBLA-Recomp-v0.9.zip",
      size: "11.9 MB",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/aegis-wing.svg",
    alt: "Aegis Wing (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Native Windows PC version of Aegis Wing (Xbox Live Arcade, 2007) created through static recompilation with ReXGlue, up to 4K at 60 FPS with keyboard, mouse and controllers. Requires your own copy. Latest release: v0.9.1.",
  notesEs: "Versión nativa para Windows de Aegis Wing (Xbox Live Arcade, 2007) creada mediante recompilación estática con ReXGlue, hasta 4K a 60 FPS con teclado, ratón y mandos. Requiere tu propia copia. Última release: v0.9.1.",
};
