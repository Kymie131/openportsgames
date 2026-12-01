import type { Port } from "@/lib/ports/schema";

export const WiiFitPlus: Port = {
  schema: "port",
  id: "wii-fit-plus",
  title: "Wii Fit Plus",
  game: "Wii Fit Plus",
  developers: ["Tanline666"],
  publisher: "Nintendo",
  originalYear: 2009,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Tanline666/veryfat-dungeon"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Wii%20Fit%20Plus%20(USA).png",
      alt: "Wii Fit Plus gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Wii/Named_Boxarts/Wii%20Fit%20Plus%20(Asia).png",
    alt: "Wii Fit Plus (box art)",
    credit: "Box art",
  },
  summary: "Wii Fit is a 2007 exergaming video game developed and published by Nintendo for the Wii. It features a variety of yoga, strength training, aerobics, and balance mini-games for use with the Wii Balance Board peripheral. Designer Hiroshi Matsunaga described the game as a \"way to help get families exercising together\". It has since been adopted by various health clubs around the world, and has previously been used for physiotherapy rehabilitation in children and in nursing homes to improve posture in the elderly.",
  summaryEs: "Wii Fit Plus es un videojuego creado por Nintendo.",
  notes: "Wii Fit Plus decomp.",
  notesEs: "Decompilación de Wii Fit Plus.",
};
