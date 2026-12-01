import type { Port } from "@/lib/ports/schema";

export const witcher2SwitchRecomp: Port = {
  schema: "port",
  id: "witcher-2-switch-recomp",
  title: "The Witcher 2: Assassins of Kings (Switch Recomp)",
  game: "The Witcher 2: Assassins of Kings",
  developers: ["recomp-nx"],
  publisher: "CD Projekt",
  originalYear: 2011,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-11-20" },
  sources: ["https://github.com/recomp-nx/tw2de_nx"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "The Witcher 2: Assassins of Kings is a 2011 action role-playing game developed by CD Projekt Red and published by CD Projekt. Geralt uncovers a conspiracy across the Northern Kingdoms.",
  summaryEs:
    "The Witcher 2: Assassins of Kings es un juego de rol de acción de 2011 desarrollado por CD Projekt Red y publicado por CD Projekt. Geralt descubre una conspiración en los Reinos del Norte.",
  notes:
    "Static recompilation of the Definitive Edition for Nintendo Switch. Requires your own copy.",
  notesEs:
    "Recompilación estática de la Definitive Edition para Nintendo Switch. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/the-witcher-2-assassins-of-kings.svg",
    alt: "The Witcher 2: Assassins of Kings (generated cover)",
    credit: "OpenPortsGames",
  },
};
