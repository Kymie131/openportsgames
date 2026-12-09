import type { Port } from "@/lib/ports/schema";

export const rottexpr: Port = {
  schema: "port",
  id: "rottexpr",
  title: "rottexpr",
  game: "Rise of the Triad",
  developers: ["LTCHIPS"],
  publisher: "Apogee Software",
  originalYear: 1994,
  genre: "shooter",
  openSource: true,
  portType: "source-port",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.01", date: "2021-01-19" },
  sources: ["https://github.com/LTCHIPS/rottexpr"],
  license: { spdx: "GPL-2.0" },
  verified: true,
  verifiedAt: "2026-10-01",
  originalSystems: ["MS-DOS"],
  summary: "Rise of the Triad: Dark War is a first-person shooter video game, developed and published by Apogee Software in 1995. The player controls one of five members of a United Nations backed special forces unit, who have been sent to investigate a deadly cult operating on San Nicholas Island which seeks to destroy the nearby Los Angeles.",
  summaryEs: "Rise Of The Triad es un videojuego de disparos en primera persona desarrollado y distribuido por 3D Realms. El juego narra las aventuras de un grupo de soldados pertenecientes a un grupo llamado HUNT quienes son enviados a la isla de San Nicolás a espiar las actividades de un clan liderado por un hombre que se hace llamar El Oscuro.",
  notes: "Experimental Rise of the Triad engine rewrite.",
  notesEs: "Reescritura experimental del motor de Rise of the Triad.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/LTCHIPS/rottexpr/releases/download/v0.01/rottexpr-win-binaries.zip",
      size: "7.4 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/DOS/master/Named_Boxarts/Rise%20of%20the%20Triad%20-%20Dark%20War.png",
    alt: "Rise of the Triad (box art)",
    credit: "Box art",
  },
};
