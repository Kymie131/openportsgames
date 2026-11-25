import type { Port } from "@/lib/ports/schema";

export const heroCoreGba: Port = {
  schema: "port",
  id: "hero-core-gba",
  title: "Hero Core (GBA)",
  game: "Hero Core",
  developers: ["Evan Bowman"],
  publisher: "Daniel Remar",
  originalYear: 2010,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "freeware",
  platforms: ["gba"],
  status: "beta",
  release: { version: "1.0", date: "2023-03-17" },
  sources: ["https://github.com/evanbowman/Hero-port-gba"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Windows"],
  summary:
    "Hero Core is a 2010 freeware Metroidvania shooter by Daniel Remar. The player explores a massive interconnected facility, upgrading weapons and fighting bosses.",
  summaryEs:
    "Hero Core es un shooter metroidvania freeware de 2010 creado por Daniel Remar. El jugador explora una gran instalación interconectada, mejora sus armas y combate contra jefes.",
  notes:
    "GBA port of Hero Core with the original soundtrack by Brother Android. It keeps the exploration and combat but still lacks some cutscenes, two bosses and the harder difficulty modes.",
  notesEs:
    "Port para GBA de Hero Core con la banda sonora original de Brother Android. Mantiene la exploración y el combate, pero aún faltan algunas cinemáticas, dos jefes y los modos de dificultad altos.",
  cover: {
    src: "https://openportsgames.com/covers/generated/hero-core.svg",
    alt: "Hero Core (generated cover)",
    credit: "OpenPortsGames",
  },
};
