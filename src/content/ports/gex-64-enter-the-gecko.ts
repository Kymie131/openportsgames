import type { Port } from "@/lib/ports/schema";

export const Gex64EnterTheGecko: Port = {
  schema: "port",
  id: "gex-64-enter-the-gecko",
  title: "Gex 64: Enter the Gecko",  game: "Gex 64: Enter the Gecko",
  developers: ["MatBourgon"],  publisher: "Crystal Dynamics",  originalYear: 1998,
  portType: "decompilation",  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/MatBourgon/Gex64Decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Gex%2064%20-%20Enter%20the%20Gecko%20(USA).png",
      alt: "Gex 64: Enter the Gecko gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/59/Gex2Cover.jpg",
    alt: "Gex 64: Enter the Gecko (box art)",
    credit: "Wikipedia",
  },  summary: "Gex 64: Enter the Gecko is a 1998 platform game developed by Crystal Dynamics and published by Midway. The gecko Gex travels through television channels, parodying films and shows while collecting remotes.",  summaryEs: "Gex 64: Enter the Gecko es un juego de plataformas de 1998 desarrollado por Crystal Dynamics y publicado por Midway. El geco Gex viaja por canales de televisión, parodiando películas y programas mientras recoge mandos.",  notes: "Decompilation of Gex 64.",
  notesEs: "Decompilación de Gex 64.",
};
