import type { Port } from "@/lib/ports/schema";

export const dragonSCrownProPc: Port = {
  schema: "port",
  id: "dragon-s-crown-pro-pc",
  title: "Dragon's Crown Pro (PC)",
  game: "Dragon's Crown Pro",
  developers: ["saulob"],
  publisher: "Vanillaware",
  originalYear: 2018,
  portType: "runtime-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "1.7.0", date: "2026-12-03" },
  sources: ["https://github.com/saulob/dragons-crown-pro-pc"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 4"],
  summary:
    "Dragon's Crown is a 2013 action role-playing game developed by Vanillaware for the PlayStation 3 and PlayStation Vita. The game was published in Japan and North America by Atlus and in PAL regions by NIS America. A high-definition port for PlayStation 4, Dragon's Crown Pro, was released by Atlus in 2018. Players navigate environments from a side-scrolling perspective, choosing from six character classes to fight in the style of a beat 'em up and acquiring loot through repeated dungeon exploration.",
  summaryEs:
    "Dragon's Crown es un juego de rol de acción de 2013 desarrollado por Vanillaware para PlayStation 3 y PlayStation Vita. La versión Pro se lanzó para PlayStation 4 en 2018 con gráficos mejorados.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/saulob/dragons-crown-pro-pc/releases/download/v1.7.0/DragonsCrownProPC-v1.7.0-windows-x64.zip",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/dragon-s-crown-pro.svg",
    alt: "Dragon's Crown Pro (generated cover)",
    credit: "OpenPortsGames",
  },
  notes:
    "Dragon's Crown Pro (Vanillaware, 2018) running on Windows and Linux through a runtime layer. Latest release: v1.7.0. You need your own copy of the game.",
  notesEs:
    "Dragon's Crown Pro (Vanillaware, 2018) en Windows y Linux mediante capa de ejecución. Última release: v1.7.0. Necesitas tu propia copia.",
};
