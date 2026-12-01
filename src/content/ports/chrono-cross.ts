import type { Port } from "@/lib/ports/schema";

export const ChronoCross: Port = {
  schema: "port",
  id: "chrono-cross",
  title: "Chrono Cross",
  game: "Chrono Cross",
  developers: ["jdperos"],
  publisher: "Square",
  originalYear: 1999,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/jdperos/chrono-cross-decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Chrono%20Cross%20(USA).png",
      alt: "Chrono Cross gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/9a/Chronocrossbox.jpg",
    alt: "Chrono Cross (box art)",
    credit: "Wikipedia",
  },
  summary: "Chrono Cross is a 1999 role-playing video game developed and published by Square for the PlayStation video game console. It is set in the same world as Chrono Trigger, which was released in 1995 for the Super Nintendo Entertainment System. Chrono Cross was designed primarily by scenarist and director Masato Kato, who had help from other designers who also worked on Chrono Trigger, including art director Yasuyuki Honne and composer Yasunori Mitsuda. Nobuteru Yūki designed the characters of the game.",
  summaryEs: "Chrono Cross es un videojuego RPG desarrollado y distribuido por Squaresoft para la consola Sony PlayStation. Es la secuela de Chrono Trigger, lanzada en 1995 para Super Nintendo Entertainment System. Chrono Cross fue desarrollado principalmente por el guionista y director Masato Kato y otros programadores del Chrono Trigger, incluyendo el director de arte Yasuyuki Honne y el planificador de sonido Minoru Akao. El compositor Yasunori Mitsuda compuso la música del Chrono Cross y Nobuteru Yūki diseñó sus personajes.",
  notes: "A 100% matching Chrono Cross decompilation, based on the Radical Dreamers version.",
  notesEs: "Decompilación 100% exacta de Chrono Cross, basada en la versión Radical Dreamers.",
};
