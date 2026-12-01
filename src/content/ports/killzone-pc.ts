import type { Port } from "@/lib/ports/schema";

export const killzonePc: Port = {
  schema: "port",
  id: "killzone-pc",
  title: "Killzone (PC)",
  game: "Killzone",
  developers: ["drakolordx7"],
  publisher: "Guerrilla Games",
  originalYear: 2004,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/drakolordx7/KillzoneRecomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  summary: "Killzone is a 2004 first-person shooter video game developed by Guerrilla Games and published by Sony Computer Entertainment for the PlayStation 2. It is the first installment of the Killzone series and the first partnership between Guerrilla and Sony. A remaster developed by Supermassive Games was re-released within the Killzone Trilogy for PlayStation 3 as well as a standalone PSN title in 2012.",
  summaryEs: "Killzone es un videojuego de acción de disparos en primera persona desarrollado por Guerrilla Games y publicado por Sony Computer Entertainment para la PlayStation 2. Es la primera entrega de la serie Killzone y la primera colaboración entre Guerrilla y Sony. Una remasterización desarrollada por Supermassive Games fue relanzada dentro de Killzone Trilogy para PlayStation 3, así como un título independiente de PSN en 2012.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Killzone%20(USA).png",
      alt: "Killzone gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Killzone%20(USA).png",
    alt: "Killzone (box art)",
    credit: "libretro",
  },
  notes: "Killzone (Guerrilla Games, 2004) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Killzone (Guerrilla Games, 2004) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
