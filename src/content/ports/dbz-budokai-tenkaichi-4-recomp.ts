import type { Port } from "@/lib/ports/schema";

export const dbzBudokaiTenkaichi4Recomp: Port = {
  schema: "port",
  id: "dbz-budokai-tenkaichi-4-recomp",
  title: "Dragon Ball Z: Budokai Tenkaichi 4 (BT3 Mod)",
  game: "Dragon Ball Z: Budokai Tenkaichi 3",
  developers: ["recomp-code"],
  publisher: "Bandai Namco Games",
  originalYear: 2007,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["macos", "web"],
  status: "beta",
  release: { version: "2.5.6", date: "2026-10-25" },
  sources: ["https://github.com/recomp-code/dbz-bt4-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 2"],
  summary:
    "Dragon Ball Z: Budokai Tenkaichi 3 is a 2007 fighting game developed by Spike Chunsoft and published by Bandai Namco Games for PlayStation 2. Budokai Tenkaichi 4 is a fan mod that expands the roster and stages.",
  summaryEs:
    "Dragon Ball Z: Budokai Tenkaichi 3 es un juego de lucha de 2007 desarrollado por Spike Chunsoft y publicado por Bandai Namco Games para PlayStation 2. Budokai Tenkaichi 4 es un mod de fans que amplía la plantilla y los escenarios.",
  notes:
    "Static recompilation of the Budokai Tenkaichi 4 mod with PS2Recomp, with native macOS and browser builds. Requires your own disc.",
  notesEs:
    "Recompilación estática del mod Budokai Tenkaichi 4 con PS2Recomp, con builds nativas para macOS y navegador. Requiere tu propio disco.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/recomp-code/dbz-bt4-recomp/HEAD/docs/screenshots/android_ajustes.jpg",
      alt: "Dragon Ball Z: Budokai Tenkaichi 3 port screenshot",
      credit: "recomp-code/dbz-bt4-recomp",
    },
    {
      src: "https://raw.githubusercontent.com/recomp-code/dbz-bt4-recomp/HEAD/docs/screenshots/android_biblioteca.jpg",
      alt: "Dragon Ball Z: Budokai Tenkaichi 3 port screenshot",
      credit: "recomp-code/dbz-bt4-recomp",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Dragon%20Ball%20Z%20-%20Budokai%20Tenkaichi%203%20(Europe,%20Australia)%20(En,Fr,De,Es,It).png",
    alt: "Dragon Ball Z: Budokai Tenkaichi 3 (box art)",
    credit: "libretro",
  },
};
