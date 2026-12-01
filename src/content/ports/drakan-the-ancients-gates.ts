import type { Port } from "@/lib/ports/schema";

export const DrakanTheAncientsGates: Port = {
  schema: "port",
  id: "drakan-the-ancients-gates",
  title: "Drakan: The Ancients' Gates",
  game: "Drakan: The Ancients' Gates",
  developers: ["cScarletter"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 2002,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/cScarletter/Drakan-The-Ancient-Gates-Decompilation-"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Drakan%20-%20The%20Ancients'%20Gates%20(USA).png",
      alt: "Drakan: The Ancients' Gates gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/16/Drakan_-_The_Ancients%27_Gates_Coverart.png",
    alt: "Drakan: The Ancients' Gates (cover)",
    credit: "Wikipedia",
  },
  summary: "Drakan: The Ancients' Gates is a 2002 action-adventure video game developed by Surreal Software and published by Sony Computer Entertainment for the PlayStation 2. It is the sequel to Surreal Software's 1999 Windows game Drakan: Order of the Flame. which was published by SCE subsidiary Psygnosis. The game's name comes from the eponymous Ancients' Gates, which are the central focus of the story.",
  summaryEs: "Drakan: The Ancients' Gates es un videojuego de acción y aventura publicado por Sony Interactive Entertainment en 2002.",
  notes: "Investigating and decompiling Drakan: The Ancient Gates for PS2.",
  notesEs: "Investigación y decompilación de Drakan: The Ancients' Gates para PS2.",
};
