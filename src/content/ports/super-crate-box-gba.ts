import type { Port } from "@/lib/ports/schema";

export const superCrateBoxGba: Port = {
  schema: "port",
  id: "super-crate-box-gba",
  title: "Super Crate Box (GBA)",
  game: "Super Crate Box",
  developers: ["Peter Black"],
  publisher: "Vlambeer",
  originalYear: 2010,
  portType: "reimplementation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: null, date: null },
  sources: ["https://github.com/Peter-black/SuperCrateBox-GBA"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Microsoft Windows"],
  summary:
    "Super Crate Box is a 2010 arcade shooter by Vlambeer. Players collect crates while fighting endless waves of enemies in single-screen arenas.",
  summaryEs:
    "Super Crate Box es un shooter arcade de 2010 creado por Vlambeer. Los jugadores recogen cajas mientras combaten oleadas infinitas de enemigos en arenas de una sola pantalla.",
  notes:
    "Simplified GBA clone built from scratch. It keeps the crate-collecting loop, enemy waves and weapon pickups, with GBA sprites and controls; it is not a port of Vlambeer's engine.",
  notesEs:
    "Clon simplificado para GBA hecho desde cero. Conserva el bucle de recoger cajas, las oleadas de enemigos y las armas, con sprites y controles de GBA; no es un port del motor de Vlambeer.",
  cover: {
    src: "https://openportsgames.com/covers/generated/super-crate-box.svg",
    alt: "Super Crate Box (generated cover)",
    credit: "OpenPortsGames",
  },
};
