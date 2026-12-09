import type { Port } from "@/lib/ports/schema";

export const chexQuestGba: Port = {
  schema: "port",
  id: "chex-quest-gba",
  title: "Chex Quest (GBA)",
  game: "Chex Quest",
  developers: ["Jinroh"],
  publisher: "Ralston Purina",
  originalYear: 1996,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "freeware",
  platforms: ["gba"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://bitbucket.org/Mackya/chexquestgba/"],
  license: { spdx: "NOASSERTION", note: "Doom engine GPL-2.0; Chex Quest assets are proprietary" },
  verified: false,

  sourceDead: true,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["MS-DOS"],
  summary:
    "Chex Quest is a 1996 first-person shooter created by Digital Café for Ralston Purina. A Chex Warrior travels to Planet Bazoik to rescue colonists and defeat the Flemoids with a zorcher.",
  summaryEs:
    "Chex Quest es un shooter en primera persona de 1996 creado por Digital Café para Ralston Purina. Un guerrero Chex viaja al planeta Bazoik para rescatar a los colonos y derrotar a los Flemoides con un zorcher.",
  notes:
    "Fork of GBADoom that converts Doom into Chex Quest. It changes the text, sounds, music and HUD, keeps the Doom engine, and disables episode selection. Version 0.9a is a work-in-progress build with a known exit-switch hang on level 2.",
  notesEs:
    "Fork de GBADoom que convierte Doom en Chex Quest. Cambia textos, sonidos, música y HUD, mantiene el motor de Doom y desactiva la selección de episodios. La versión 0.9a es una build en progreso con un cuelgue conocido al activar la salida del nivel 2.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/12/Chex_Quest-front_cover.png",
    alt: "Chex Quest (box art)",
    credit: "Wikipedia",
  },
};
