import type { Port } from "@/lib/ports/schema";

export const StarOceanTillTheEndOfTime: Port = {
  schema: "port",
  id: "star-ocean-till-the-end-of-time",
  title: "Star Ocean: Till the End of Time",
  game: "Star Ocean: Till the End of Time",
  developers: ["celophi"],
  publisher: "Enix",
  originalYear: 2003,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/celophi/so3-decomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Star%20Ocean%20-%20Till%20the%20End%20of%20Time%20(USA)%20(Disc%201).png",
      alt: "Star Ocean: Till the End of Time gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Star%20Ocean%20-%20Till%20the%20End%20of%20Time%20(Europe)%20(Disc%201).png",
    alt: "Star Ocean: Till the End of Time (box art)",
    credit: "Box art",
  },
  summary: "Star Ocean: Till the End of Time is an action role-playing game, the third main game in the Star Ocean series. The game was developed by tri-Ace and published by Square Enix for the PlayStation 2 console. It was released in Japan, North America, and the PAL territories. The original Japanese release date was in February 2003 by Enix, its penultimate release before its merger to become Square Enix. It was re-released in 2004 as a two-disc Director's Cut version with bonus features such as new characters and dungeons.",
  summaryEs: "Star Ocean: Till the End of Time es un juego de RPG, sucesor de los juegos Star Ocean y Star Ocean: 2nd Story. Fue creado por Tri-Ace y publicado por Square Enix para la consola PlayStation 2. Ha sido lanzado en Japón, Norteamérica y Europa.",
  notes: "Matching decompilation of Star Ocean: Till the End of Time (PS2).",
  notesEs: "Decompilación que coincide de Star Ocean: Till the End of Time (PS2).",
};
