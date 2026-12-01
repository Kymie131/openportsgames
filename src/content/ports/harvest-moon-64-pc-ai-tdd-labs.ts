import type { Port } from "@/lib/ports/schema";

export const harvestMoon64PcAiTddLabs: Port = {
  schema: "port",
  id: "harvest-moon-64-pc-ai-tdd-labs",
  title: "Harvest Moon 64 (PC, ai-tdd-labs)",
  game: "Harvest Moon 64",
  developers: ["ai-tdd-labs"],
  publisher: "Natsume",
  originalYear: 1999,
  portType: "recompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/ai-tdd-labs/harvest-moon-64-recompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/ai-tdd-labs/harvest-moon-64-recompiled/HEAD/docs/screenshots/in-game.png",
      alt: "Harvest Moon 64 port screenshot",
      credit: "ai-tdd-labs/harvest-moon-64-recompiled",
    },
    {
      src: "https://raw.githubusercontent.com/ai-tdd-labs/harvest-moon-64-recompiled/HEAD/docs/screenshots/intro.png",
      alt: "Harvest Moon 64 port screenshot",
      credit: "ai-tdd-labs/harvest-moon-64-recompiled",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6a/Harvest_Moon_64_Coverart.png",
    alt: "Harvest Moon 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Harvest Moon 64, released in Japan as Bokujō Monogatari 2 (牧場物語2), is a 1999 farm simulation video game developed by Victor Interactive Software for the Nintendo 64 console. It was published by Victor Interactive in Japan and by Natsume Inc. in North America. It is the third game in the Story of Seasons series.",
  summaryEs: "Harvest Moon 64 es un videojuego de simulación publicado por Winning Entertainment Group en 1999.",
  notes: "Harvest Moon 64 (Natsume, 1999) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Harvest Moon 64 (Natsume, 1999) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
