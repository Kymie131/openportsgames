import type { Port } from "@/lib/ports/schema";

export const PopnMusic: Port = {
  schema: "port",
  id: "popn-music",
  title: "Pop'N Music",
  game: "Pop'N Music",
  developers: ["Erizur"],
  publisher: "Unknown",
  originalYear: 1999,
  portType: "decompilation",
  genre: "music",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Erizur/slpm86183"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Pop'n%20Music%20(Japan).png",
      alt: "Pop'N Music gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Pnm_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=original",
    alt: "Pop'N Music (cover)",
    credit: "Wikipedia",
  },
  summary: "Pop'N Music is a music game in 1999.",
  summaryEs: "pop'n music , es el primer videojuego de la franquicia de la saga de pop'n music. Su primer debut fue en septiembre de 1998 en la versión Arcade, y en febrero de 1999 salieron sus versiones caseras para PlayStation y Sega Dreamcast. fue desarrollado por Konami y MZD Design.",
  notes: "pop'n music CS1 PSX decompilation.",
  notesEs: "Decompilación de pop'n music CS1 para PSX.",
};
