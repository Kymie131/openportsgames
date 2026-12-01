import type { Port } from "@/lib/ports/schema";

export const apexjclBlinx2Recomp: Port = {
  schema: "port",
  id: "apexjcl-blinx2-recomp",
  title: "Blinx 2: Masters of Time and Space",
  game: "Blinx 2: Masters of Time and Space",
  developers: ["apexJCL"],
  publisher: "Xbox Game Studios",
  originalYear: 2004,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "2026.10.3", date: "2026-10-22" },
  sources: ["https://github.com/apexJCL/blinx2-recomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  summary: "Blinx 2: Masters of Time and Space is a platform video game developed by Artoon and published by Microsoft Game Studios for the Xbox. Released in 2004, it is the sequel to Blinx: The Time Sweeper and was the second and final installment of the series. It received mixed reviews from critics. Like the previous installment, it is playable on an Xbox 360 using backwards compatibility.",
  summaryEs: "Blinx 2: Masters of Time and Space es un juego de plataformas desarrollado por Artoon y publicado por Microsoft Game Studios. Fue lanzado para la Xbox el 18 de noviembre de 2004. Es secuela de Blinx: The Time Sweeper, que fue lanzada para Xbox en 2002.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/apexJCL/blinx2-recomp/releases/download/v2026.11.2/blinx2-wizard-v2026.11.2-windows-x64.zip",
      size: "11.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Blinx%202%20-%20Masters%20of%20Time%20and%20Space%20(USA).png",
      alt: "Blinx 2: Masters of Time and Space gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Microsoft%20-%20Xbox/Named_Boxarts/Blinx%202%20-%20Masters%20of%20Time%20and%20Space%20(USA).png",
    alt: "Blinx 2: Masters of Time and Space (box art)",
    credit: "libretro",
  },
  notes: "Blinx 2: Masters of Time and Space: static recompilation by apexJCL for Windows. Bring your own copy of the game.",
  notesEs: "Blinx 2: Masters of Time and Space: recompilación estática de apexJCL para Windows. Aporta tu propia copia del juego.",
};
