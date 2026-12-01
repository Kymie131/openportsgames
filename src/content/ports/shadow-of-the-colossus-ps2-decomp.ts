import type { Port } from "@/lib/ports/schema";

export const shadowOfTheColossusPs2Decomp: Port = {
  schema: "port",
  id: "shadow-of-the-colossus-ps2-decomp",
  title: "Shadow of the Colossus (PS2 decomp)",
  game: "Shadow of the Colossus",
  developers: ["TheRealestNwah"],
  publisher: "Team Ico",
  originalYear: 2005,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/TheRealestNwah/sotc-decomp"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Shadow%20of%20the%20Colossus%20(USA).png",
      alt: "Shadow of the Colossus gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/f/f8/Shadow_of_the_Colossus_%282005%29_cover.jpg",
    alt: "Shadow of the Colossus (box art)",
    credit: "Wikipedia",
  },
  summary: "Shadow of the Colossus is a 2005 action-adventure game developed and published by Sony Computer Entertainment for the PlayStation 2. It takes place in a fantasy setting and follows Wander, a young man who enters an isolated and abandoned region of the realm seeking the power to revive a girl named Mono. The player assumes the role of Wander as he embarks on a mission that might entail Mono's resurrection: to locate and destroy the colossi, sixteen massive beings spread across the forbidden land, which the protagonist traverses by horseback and on foot.",
  summaryEs: "Shadow of the Colossus es un videojuego de acción-aventura desarrollado y publicado por Sony Computer Entertainment (SCEI) para PlayStation 2. El juego fue publicado en Norteamérica y Japón en octubre de 2005, y posteriormente en Europa en febrero de 2006. Fue creado por el Estudio Internacional de Producción 1 de SCEI, el mismo grupo de desarrollo responsable del éxito de culto Ico.",
  notes: "Shadow of the Colossus (Team Ico, 2005) running on Windows through decompilation. You need your own copy of the game.",
  notesEs: "Shadow of the Colossus (Team Ico, 2005) en Windows mediante decompilación. Necesitas tu propia copia del juego.",
};
