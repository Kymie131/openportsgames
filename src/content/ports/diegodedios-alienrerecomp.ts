import type { Port } from "@/lib/ports/schema";

export const diegodediosAlienrerecomp: Port = {
  schema: "port",
  id: "diegodedios-alienrerecomp",
  title: "Alien Resurrection (AlienReRecomp)",
  game: "Alien Resurrection",
  developers: ["DiegoDeDios"],
  publisher: "Fox Interactive",
  originalYear: 2000,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.6", date: "2026-10-23" },
  sources: ["https://github.com/DiegoDeDios/AlienReRecomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/DiegoDeDios/AlienReRecomp/releases/download/v0.2.0/AlienResurrection-0.2.0-windows-x64.zip",
      size: "7.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Alien%20Resurrection%20(USA).png",
      alt: "Alien Resurrection gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Alien%20Resurrection%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Alien Resurrection (box art)",
    credit: "Box art",
  },
  summary: "Alien Resurrection is a 1997 American science fiction horror film directed by Jean-Pierre Jeunet, written by Joss Whedon, and starring Sigourney Weaver and Winona Ryder. It is the fourth installment of the Alien franchise, and was filmed at the 20th Century Fox studios in Los Angeles, California.",
  summaryEs: "El término null, nulo o nil es a menudo utilizado en la computación para hacer referencia a la nada. Su significado y uso varía según el lenguaje de programación.",
  notes: "Alien Resurrection: static recompilation by DiegoDeDios for Windows. Bring your own copy of the game.",
  notesEs: "Alien Resurrection: recompilación estática de DiegoDeDios para Windows. Aporta tu propia copia del juego.",
};
