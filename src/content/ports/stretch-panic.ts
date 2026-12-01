import type { Port } from "@/lib/ports/schema";

export const StretchPanic: Port = {
  schema: "port",
  id: "stretch-panic",
  title: "Stretch Panic",
  game: "Stretch Panic",
  developers: ["Harskov"],
  publisher: "Conspiracy Entertainment",
  originalYear: 2001,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Harskov/stretch-panic-usa"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Stretch%20Panic%20(USA).png",
      alt: "Stretch Panic gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Stretch%20Panic%20(USA).png",
    alt: "Stretch Panic (box art)",
    credit: "Box art",
  },
  summary: "Stretch Panic, known as Freak Out in Europe and Oceania and Hippa Linda in Japan, is an action game designed by Treasure Co. Ltd. It was a landmark title for the developer as it was their first game to feature movement in three dimensions; prior to Stretch Panic they had been a developer of 2D titles. The game revolves around a girl named Linda who has the power to pinch, stretch, and bend objects and enemies with a magic scarf as she battles her demon possessed sisters. The game was released on July 27, 2001 in Europe, August 28, 2001 in North America and December 6, 2001 in Japan.",
  summaryEs: "Stretch Panic es un videojuego de acción y aventura publicado por Conspiracy Entertainment en 2001.",
  notes: "Matching decompilation of Stretch Panic (USA, SLUS_201.82) for PlayStation 2.",
  notesEs: "Decompilación que coincide de Stretch Panic (USA, SLUS_201.82) para PlayStation 2.",
};
