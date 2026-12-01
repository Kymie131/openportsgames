import type { Port } from "@/lib/ports/schema";

export const projectMidasPc: Port = {
  schema: "port",
  id: "project-midas-pc",
  title: "Project Midas (GoldenEye 007)",
  game: "GoldenEye 007",
  developers: ["murkantor"],
  publisher: "Nintendo",
  originalYear: 1997,
  portType: "decompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "stable",
  release: { version: "1.0.1", date: "2026-10-18" },
  sources: ["https://github.com/murkantor/Project-Midas"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-21",
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/murkantor/Project-Midas/releases/download/1.0.2b/ProjectMidas-v1.0.2b-windows.zip",
      size: "6.9 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/murkantor/Project-Midas/releases/download/1.0.2b/ProjectMidas-v1.0.2b-linux.zip",
      size: "6.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/GoldenEye%20007%20(USA).png",
      alt: "GoldenEye 007 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/13/GoldenEye_007_N64_cover.jpg",
    alt: "GoldenEye 007 (box art)",
    credit: "Wikipedia",
  },
  summary: "GoldenEye 007 is a 2010 first-person shooter video game developed by Eurocom and published by Activision for the Wii, with a handheld version for Nintendo DS developed by n-Space. It is a modern reimagining of the 1995 James Bond film GoldenEye as well as a remake of the 1997 Nintendo 64 game of the same name. The game was officially announced by Nintendo at their E3 2010 conference presentation. It was released in November 2010 in tandem with another James Bond game, Blood Stone. It was the fifth James Bond game developed by Eurocom and their second under Activision.",
  summaryEs: "GoldenEye 007 es un videojuego de disparos en primera persona desarrollado por Eurocom y distribuido por Activision y MGM Interactive. Es el remake del videojuego del mismo nombre desarrollado por Rare y publicado por Nintendo en 1997 para la consola Nintendo 64 y una reinterpretación de la película de James Bond de 1995, GoldenEye.",
  notes: "PC port of GoldenEye 007 built from the Nintendo 64 decompilation, with widescreen, mouse look and modern controller support. Co-op, netplay and mods are in development.",
  notesEs: "Port para PC de GoldenEye 007 construido desde la descompilación de Nintendo 64, con pantalla ancha, ratón y mandos modernos. El cooperativo, el netplay y los mods están en desarrollo.",
};
