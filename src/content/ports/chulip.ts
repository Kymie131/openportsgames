import type { Port } from "@/lib/ports/schema";

export const Chulip: Port = {
  schema: "port",
  id: "chulip",
  title: "Chulip",
  game: "Chulip",
  developers: ["aaaaaaaaaaway"],
  publisher: "Victor Interactive Software",
  originalYear: 2002,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/aaaaaaaaaaway/chulip-decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Chulip%20(USA).png",
      alt: "Chulip gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6e/Coverchulip.jpg",
    alt: "Chulip (cover)",
    credit: "Wikipedia",
  },
  summary: "Chulip (チュウリップ), stylized as Chu♥lip, is an adventure/simulation video game developed by Punchline and released on October 3, 2002, in Japan by Victor Interactive Software for the PlayStation 2. After numerous delays, the game was released in North America by Natsume Inc. on February 13, 2007, as a GameStop-exclusive title. It was released on the PlayStation Network as a \"PS2 Classic\" on December 4, 2012, exclusively in North America.",
  summaryEs: "Chulip es un videojuego de acción y aventura publicado por Victor Interactive Software en 2002.",
  notes: "Matching decompilation of Chulip (USA) for PlayStation 2.",
  notesEs: "Decompilación que coincide de Chulip (USA) para PlayStation 2.",
};
