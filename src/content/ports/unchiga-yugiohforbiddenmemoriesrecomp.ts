import type { Port } from "@/lib/ports/schema";

export const unchigaYugiohforbiddenmemoriesrecomp: Port = {
  schema: "port",
  id: "unchiga-yugiohforbiddenmemoriesrecomp",
  title: "Yu-Gi-Oh! Forbidden Memories",
  game: "Yu-Gi-Oh! Forbidden Memories",
  developers: ["Unchiga"],
  publisher: "Konami",
  originalYear: 1999,
  portType: "recompilation",
  genre: "strategy",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.6.2", date: "2026-09-20" },
  sources: ["https://github.com/Unchiga/YuGiOhForbiddenMemoriesRecomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Unchiga/YuGiOhForbiddenMemoriesRecomp/releases/download/v0.6.2/ygofm-0.6.2-win-x64.zip",
      size: "33.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Unchiga/YuGiOhForbiddenMemoriesRecomp/HEAD/docs/screenshots/card-effects-time-wizard.png",
      alt: "Yu-Gi-Oh! Forbidden Memories port screenshot",
      credit: "Unchiga/YuGiOhForbiddenMemoriesRecomp",
    },
    {
      src: "https://raw.githubusercontent.com/Unchiga/YuGiOhForbiddenMemoriesRecomp/HEAD/docs/screenshots/card-manager-time-wizard.png",
      alt: "Yu-Gi-Oh! Forbidden Memories port screenshot",
      credit: "Unchiga/YuGiOhForbiddenMemoriesRecomp",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Yu-Gi-Oh!%20Forbidden%20Memories%20(Europe).png",
    alt: "Yu-Gi-Oh! Forbidden Memories (box art)",
    credit: "Box art",
  },
  summary: "Yu-Gi-Oh! Forbidden Memories is a 1999 digital collectible card game developed and published by Konami for the PlayStation. It is based on the Kazuki Takahashi manga Yu-Gi-Oh! and operates on a modified version of the Yu-Gi-Oh! Trading Card Game. The single-player campaign follows an ancient Egyptian prince, an ancestor of series protagonist Yugi Mutou, who must recover the Millennium Items and thwart the scheme of the evil high priest Heishin. The game was originally released in Japan in 1999, followed by releases in North America in 2002 and in Europe in 2003.",
  summaryEs: "Yu-Gi-Oh! Forbidden Memories, es un videojuego basado en el manga y series de anime Yu-Gi-Oh!.",
  notes: "Yu-Gi-Oh! Forbidden Memories: static recompilation by Unchiga for Windows. Bring your own copy of the game.",
  notesEs: "Yu-Gi-Oh! Forbidden Memories: recompilación estática de Unchiga para Windows. Aporta tu propia copia del juego.",
};
