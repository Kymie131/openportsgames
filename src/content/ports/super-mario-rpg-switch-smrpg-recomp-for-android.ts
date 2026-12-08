import type { Port } from "@/lib/ports/schema";

export const superMarioRpgSwitchSmrpgRecompForAndroid: Port = {
  schema: "port",
  id: "super-mario-rpg-switch-smrpg-recomp-for-android",
  title: "Super Mario RPG (Switch) (SMRPG Recomp for Android)",
  game: "Super Mario RPG (Switch)",
  developers: ["ElKiro1311"],
  publisher: "Nintendo",
  originalYear: 2023,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "alpha",
  release: { version: "0.12.0-alpha", date: "2026-12-03" },
  sources: ["https://github.com/ElKiro1311/smrpg-recompiled-android"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Super Mario RPG (Switch) is a 2023 role-playing video game published by Nintendo for Nintendo Switch.",
  summaryEs: "Super Mario RPG (Switch) es un videojuego de rol de 2023 publicado por Nintendo para Nintendo Switch.",
  notes: "Fan-made recompilation of Super Mario RPG (Switch). Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Super Mario RPG (Switch). Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/super-mario-rpg-switch.svg",
    alt: "Super Mario RPG (Switch) (generated cover)",
    credit: "OpenPortsGames",
  },
};
