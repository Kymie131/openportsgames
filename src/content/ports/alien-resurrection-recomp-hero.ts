import type { Port } from "@/lib/ports/schema";

export const alienResurrectionRecompHero: Port = {
  schema: "port",
  id: "alien-resurrection-recomp-hero",
  title: "Alien Resurrection Recomp (Heromachine)",
  game: "Alien Resurrection",
  developers: ["Heromachine"],
  publisher: "Fox Interactive",
  originalYear: 2000,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.3.0", date: "2026-10-01" },
  sources: ["https://github.com/Heromachine/AlienResurrection-Recompilation"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["alien-resurrection-recomp"],
  downloads: [
    {
      label: "Linux x64",
      url: "https://github.com/Heromachine/AlienResurrection-Recompilation/releases/download/v0.3.0/AlienResurrectionRecompilation-v0.3.0-linux-x64.zip",
      size: "44.7 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/Heromachine/AlienResurrection-Recompilation/releases/download/v0.3.0/AlienResurrectionRecompilation-v0.3.0-x86_64.AppImage",
      size: "41.2 MB",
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
  notes: "Static recompilation of Alien Resurrection (PlayStation, 2000) for Windows. Bring your own disc. Latest release: v0.3.0.",
  notesEs: "Recompilación estática de Alien Resurrection (PlayStation, 2000) para Windows. Aporta tu propio disco. Última release: v0.3.0.",
};
