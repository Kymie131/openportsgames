import type { Port } from "@/lib/ports/schema";

export const kingdomHearts3582DaysRecomp: Port = {
  schema: "port",
  id: "kingdom-hearts-358-2-days-recomp",
  title: "Kingdom Hearts 358/2 Days Recompiled",
  game: "Kingdom Hearts 358/2 Days",
  developers: ["Yokimitsuro"],
  publisher: "Square Enix",
  originalYear: 2009,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.5", date: "2026-11-06" },
  sources: ["https://github.com/Yokimitsuro/khdays-port"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  summary: "Kingdom Hearts 358/2 Days is a 2009 action role-playing game developed by h.a.n.d. and published by Square Enix in collaboration with Disney Interactive Studios for the Nintendo DS. It is the fifth installment in the Kingdom Hearts series, and takes place near the end of the first game in parallel to Kingdom Hearts: Chain of Memories, leading directly into the events of Kingdom Hearts II. The game was released worldwide in 2009.",
  summaryEs: "Kingdom Hearts 358/2 Days es un juego de acción desarrollado por h.a.n.d. y publicado por Square Enix, en conjunto con Disney Interactive Studios, para la consola Nintendo DS.",
  notes:
    "Experimental native PC runtime for Kingdom Hearts 358/2 Days (Nintendo DS). It needs your own copy of the game.",
  notesEs:
    "Runtime nativo experimental para PC de Kingdom Hearts 358/2 Days (Nintendo DS). Necesita tu propia copia del juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Yokimitsuro/khdays-port/releases/download/v0.1.5/KH358-2-Days-Port-Setup-0.1.5.exe",
      size: "30.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Kingdom%20Hearts%20-%20358-2%20Days%20(USA).png",
      alt: "Kingdom Hearts 358/2 Days gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Boxarts/Kingdom%20Hearts%20-%20358-2%20Days%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Kingdom Hearts 358/2 Days (box art)",
    credit: "Box art",
  },
};
