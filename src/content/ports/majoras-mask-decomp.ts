import type { Port } from "@/lib/ports/schema";

export const majorasMaskDecomp: Port = {
  schema: "port",
  id: "majoras-mask-decomp",
  title: "Majora's Mask Decompilation",
  game: "The Legend of Zelda: Majora's Mask",
  developers: ["zeldaret"],
  publisher: "Nintendo",
  originalYear: 2000,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/zeldaret/mm"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20Majora's%20Mask%20(USA).png",
      alt: "The Legend of Zelda: Majora's Mask gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/60/The_Legend_of_Zelda_-_Majora%27s_Mask_Box_Art.jpg",
    alt: "The Legend of Zelda: Majora's Mask (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: Majora's Mask is a 2000 action-adventure game developed and published by Nintendo for the Nintendo 64. It is the second game in The Legend of Zelda series to use 3D graphics, following Ocarina of Time (1998). Designed by a creative team led by Eiji Aonuma, Yoshiaki Koizumi, and Shigeru Miyamoto, Majora's Mask was completed in less than two years. It features enhanced graphics and several gameplay changes, but reuses elements and character models from Ocarina of Time, a creative decision made necessary by time constraints.",
  summaryEs: "The Legend of Zelda: Majora's Mask es un videojuego de acción-aventura del año 2000 desarrollado y publicado por Nintendo para la Nintendo 64. Fue el segundo juego de The Legend of Zelda que utilizó gráficos 3D, después de Ocarina of Time (1998). Diseñado por un equipo creativo liderado por Eiji Aonuma, Yoshiaki Koizumi y Shigeru Miyamoto, Majora's Mask se completó en menos de dos años.",
  notes: "Work-in-progress matching decompilation of The Legend of Zelda: Majora's Mask (Nintendo 64). It builds a byte-matching ROM from your own copy; the repository publishes no playable build of its own.",
  notesEs: "Decompilación en curso (matching) de The Legend of Zelda: Majora's Mask (Nintendo 64). Compila una ROM idéntica a la original desde tu propia copia; el repositorio no publica ninguna build jugable propia.",
};
