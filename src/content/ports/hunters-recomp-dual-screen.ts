import type { Port } from "@/lib/ports/schema";

export const huntersRecompDualScreen: Port = {
  schema: "port",
  id: "hunters-recomp-dual-screen",
  title: "Hunters Recomp (Dual Screen)",
  game: "Metroid Prime: Hunters",
  developers: ["aabrole"],
  publisher: "Nintendo",
  originalYear: 2006,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.2.5", date: "2026-09-06" },
  sources: ["https://github.com/aabrole/HuntersRecomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/aabrole/HuntersRecomp/releases/download/v0.2.5/HuntersRecomp-v0.2.5-thor-arm64.apk",
      size: "102.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Metroid%20Prime%20-%20Hunters%20(USA).png",
      alt: "Metroid Prime: Hunters gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/b2/Mph_cover_updated.jpg",
    alt: "Metroid Prime: Hunters (box art)",
    credit: "Wikipedia",
  },
  summary: "Metroid Prime Hunters is a 2006 action-adventure game developed by Nintendo Software Technology and published by Nintendo for the Nintendo DS. It was released in North America in March 2006, with other territories later. The story takes place in between the events of Metroid Prime and Metroid Prime 2: Echoes. Players assume the role of series protagonist Samus Aran, who investigates a mysterious message that originated from the Alimbic Cluster and comes into contact with a legion of bounty hunters.",
  summaryEs: "Metroid Prime: Hunters es un videojuego de acción en primera persona para Nintendo DS y cuyos acontecimientos se dan entre Metroid Prime y Metroid Prime 2: Echoes. Fue desarrollado por Nintendo Software Technology, un equipo de desarrollo interno de Nintendo con base en Redmond, Washington. El juego fue lanzado el 20 de marzo de 2006 en Estados Unidos, y en mayo y junio en Europa y Japón, respectivamente.",
  notes: "Metroid Prime: Hunters (Nintendo, 2006) for Android (static recompilation). Latest release: v0.2.5. Needs your own copy of the game (Metroid Prime Hunters (USA) 1.0 NDS).",
  notesEs: "Metroid Prime: Hunters (Nintendo, 2006) para Android (recompilación estática). Última release: v0.2.5. Necesita tu propia copia del juego.",
};
