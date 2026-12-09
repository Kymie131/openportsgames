import type { Port } from "@/lib/ports/schema";

export const disruptorRecomp: Port = {
  schema: "port",
  id: "disruptor-recomp",
  title: "Disruptor Recomp",
  game: "Disruptor",
  developers: ["RecompTeam"],
  publisher: "Universal Interactive Studios",
  originalYear: 1996,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "0.18.0", date: "2026-11-24" },
  sources: ["https://github.com/RecompTeam/DisruptorRecomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation"],
  summary:
    "Disruptor is a 1996 first-person shooter developed by Insomniac Games and published by Universal Interactive Studios for PlayStation. A psychic soldier fights an alien invasion.",
  summaryEs:
    "Disruptor es un shooter en primera persona de 1996 desarrollado por Insomniac Games y publicado por Universal Interactive Studios para PlayStation. Un soldado psíquico lucha contra una invasión alienígena.",
  notes:
    "Native Windows and Linux recompilation with widescreen, 60 FPS, up to 8x resolution, mouse/gamepad and RetroAchievements. Requires your own copy.",
  notesEs:
    "Recompilación nativa para Windows y Linux con pantalla ancha, 60 FPS, hasta 8x resolución, ratón/mando y RetroAchievements. Requiere tu propia copia.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Disruptor%20(Europe).png",
    alt: "Disruptor (box art)",
    credit: "libretro",
  },
};
