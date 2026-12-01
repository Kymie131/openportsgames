import type { Port } from "@/lib/ports/schema";

export const XenosagaEpisodeIDerWilleZurMacht: Port = {
  schema: "port",
  id: "xenosaga-episode-i-der-wille-zur-macht",
  title: "Xenosaga Episode I: Der Wille zur Macht",
  game: "Xenosaga Episode I: Der Wille zur Macht",
  developers: ["OpokXeno"],
  publisher: "Unknown",
  originalYear: 2000,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/OpokXeno/xsg-i-decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Xenosaga%20Episode%20I%20-%20Der%20Wille%20zur%20Macht%20(USA).png",
      alt: "Xenosaga Episode I: Der Wille zur Macht gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Xenosaga%20Episode%20I%20-%20Der%20Wille%20zur%20Macht%20(Japan)%20(Premium%20Box).png",
    alt: "Xenosaga Episode I: Der Wille zur Macht (box art)",
    credit: "Box art",
  },
  summary: "Xenosaga Episode I: Der Wille zur Macht is a role-playing video game developed by Monolith Soft and published by Namco for the PlayStation 2; the game was released in 2002 in Japan and 2003 in North America. It is the first entry in the Xenosaga trilogy and forms part of the wider Xeno metaseries.",
  summaryEs: "Xenosaga es una serie de videojuegos del género JRPG, con temáticas de ciencia ficción, space opera y ciertos elementos provenientes de doctrinas como el gnosticismo. Fueron publicados por Namco, y desarrollados por Monolith Soft, quienes más tarde desarrollarían también la popular saga Xenoblade Chronicles, la cual reutiliza numerosos conceptos e ideas.",
  notes: "Matching decompilation of Xenosaga Episode I: Der Wille zur Macht for the PS2.",
  notesEs: "Decompilación que coincide de Xenosaga Episode I: Der Wille zur Macht para PS2.",
};
