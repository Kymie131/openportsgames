import type { Port } from "@/lib/ports/schema";

export const portalAdvanceGba: Port = {
  schema: "port",
  id: "portal-advance-gba",
  title: "Portal Advance (GBA)",
  game: "Portal",
  developers: ["Ashley Samuelson"],
  publisher: "Valve",
  originalYear: 2007,
  portType: "reimplementation",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/ashlleysam/PortalAdvance"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Microsoft Windows"],
  summary:
    "Portal is a 2007 puzzle-platform game developed and published by Valve. Players use a portal gun to solve test chambers in the Aperture Science Enrichment Center.",
  summaryEs:
    "Portal es un juego de puzles y plataformas de 2007 desarrollado y publicado por Valve. Los jugadores usan un arma de portales para resolver cámaras de pruebas en el centro Aperture Science.",
  notes:
    "GBA puzzle game inspired by Portal. The player controls a weighted companion cube and fires linked portals to cross each test chamber; it is a from-scratch clone, not a port of Valve's engine.",
  notesEs:
    "Juego de puzles para GBA inspirado en Portal. El jugador controla un cubo de compañía y dispara portales enlazados para superar cada cámara; es un clon desde cero, no un port del motor de Valve.",
  cover: {
    src: "https://openportsgames.com/covers/generated/portal.svg",
    alt: "Portal (generated cover)",
    credit: "OpenPortsGames",
  },
};
