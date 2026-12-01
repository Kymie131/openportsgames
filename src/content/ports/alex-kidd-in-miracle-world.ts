import type { Port } from "@/lib/ports/schema";

export const AlexKiddInMiracleWorld: Port = {
  schema: "port",
  id: "alex-kidd-in-miracle-world",
  title: "Alex Kidd in Miracle World",
  game: "Alex Kidd in Miracle World",
  developers: ["lhsazevedo"],
  publisher: "Unknown",
  originalYear: 1986,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/lhsazevedo/akmw"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Sega Master System"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Master_System_-_Mark_III/master/Named_Snaps/Alex%20Kidd%20in%20Miracle%20World%20(World)%20(En)%20(Sega%20Ages).png",
      alt: "Alex Kidd in Miracle World gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/ae/AlexKiddInMiracleWorldBox.jpg",
    alt: "Alex Kidd in Miracle World (box art)",
    credit: "Wikipedia",
  },
  summary: "Alex Kidd in Miracle World is a platform game developed and published by Sega for the Master System. It was released in Japan on November 1, 1986, followed by North America in December 1986, and Europe in 1987. It was later built into many Master System and Master System II consoles. A remake developed by Jankenteam and published by Merge Games, titled Alex Kidd in Miracle World DX, was released on June 22, 2021.",
  summaryEs: "Alex Kidd in Miracle World es un videojuego de plataformas, desarrollado por Sega para la consola de 8 bits Sega Master System protagonizado por Alex Kidd. Fue lanzado por primera vez en Japón el día 1 de noviembre de 1986, y distribuido posteriormente a Europa en 1987 y anteriormente Estados Unidos en 1986.",
  notes: "Disassembly of the original Alex Kidd in Miracle World.",
  notesEs: "Desensamblado del original Alex Kidd in Miracle World.",
};
