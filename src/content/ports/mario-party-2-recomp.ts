import type { Port } from "@/lib/ports/schema";

export const marioParty2Recomp: Port = {
  schema: "port",
  id: "mario-party-2-recomp",
  title: "Mario Party 2 Recompiled",
  game: "Mario Party 2",
  developers: ["n64hub"],
  publisher: "Nintendo",
  originalYear: 1999,
  portType: "recompilation",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "0.2.26", date: "2026-11-29" },
  sources: ["https://github.com/n64hub/mario-party-2-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-29",
  originalSystems: ["Nintendo 64"],
  summary:
    "Mario Party 2 is a 1999 party game developed by Hudson Soft and published by Nintendo for the Nintendo 64. Players move around themed boards and compete in minigames to collect Stars.",
  summaryEs:
    "Mario Party 2 es un juego de fiesta de 1999 desarrollado por Hudson Soft y publicado por Nintendo para Nintendo 64. Los jugadores recorren tableros temáticos y compiten en minijuegos para conseguir estrellas.",
  notes:
    "Static recompilation of the US Nintendo 64 release for Windows and Linux, built with N64Recomp and RT64. It adds widescreen boards, frame interpolation and a browser build, and needs your own ROM.",
  notesEs:
    "Recompilación estática de la versión estadounidense de Nintendo 64 para Windows y Linux, hecha con N64Recomp y RT64. Añade tableros en pantalla ancha, interpolación de frames y una versión de navegador, y necesita tu propia ROM.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Mario%20Party%202%20(USA).png",
      alt: "Mario Party 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/mario-party-2.svg",
    alt: "Mario Party 2 (generated cover)",
    credit: "OpenPortsGames",
  },
};
