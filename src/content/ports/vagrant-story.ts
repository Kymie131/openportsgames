import type { Port } from "@/lib/ports/schema";

export const VagrantStory: Port = {
  schema: "port",
  id: "vagrant-story",
  title: "Vagrant Story",
  game: "Vagrant Story",
  developers: ["ser-pounce"],
  publisher: "Square",
  originalYear: 2000,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/ser-pounce/rood-reverse"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Vagrant%20Story%20(USA).png",
      alt: "Vagrant Story gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a3/Vagrantstorybox.jpg",
    alt: "Vagrant Story (box art)",
    credit: "Wikipedia",
  },
  summary: "Vagrant Story is a 2000 action role-playing game developed and published by Square for the PlayStation. The game has been re-released by Square Enix through the PlayStation Network for the PlayStation 3, PlayStation Portable and PlayStation Vita consoles. Vagrant Story was primarily developed by the team responsible for Final Fantasy Tactics, with Yasumi Matsuno serving as director, producer, designer, and writer.",
  summaryEs: "Vagrant Story es un juego JRPG desarrollado y publicado por Square Co., Ltd., para la consola de videojuegos PlayStation. El juego fue lanzado en el año 2000, y ha sido relanzado a través de la PlayStation Network para las consolas PlayStation 3 y PlayStation Portable. Se caracteriza por su fascinante argumento, la creación/modificación de armas, resolución de acertijos y el uso de Magia. Vagrant Story fue desarrollado principalmente por el equipo responsable de Final Fantasy Tactics, con Yasumi Matsuno como productor, escritor y director.",
  notes: "a Vagrant Story byte-matching decompilation.",
  notesEs: "Decompilación byte a byte de Vagrant Story.",
};
