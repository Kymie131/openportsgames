import type { Port } from "@/lib/ports/schema";

export const Splatoon: Port = {
  schema: "port",
  id: "splatoon",
  title: "Splatoon",
  game: "Splatoon",
  developers: ["Dexx-io"],
  publisher: "Nintendo",
  originalYear: 2015,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Dexx-io/Splatoon-Decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii U"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii_U/master/Named_Snaps/Splatoon%20(USA)%20(En%2CFr%2CEs).png",
      alt: "Splatoon gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Splatoon_monochrome_logo.svg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=original",
    alt: "Splatoon (cover)",
    credit: "Wikipedia",
  },
  summary: "Splatoon is a 2015 third-person shooter game developed and published by Nintendo for the Wii U. The game centers around player-controlled Inklings—squid-like creatures that can transform between humanoid and cephalopodic forms at will. The game centers on a variety of four-on-four online multiplayer game modes that sees Inklings use a variety of weapons that can produce and shoot ink while in their humanoid forms or tread through and hide in surfaces covered in their own ink while in their cephalopodic forms. It also includes a dedicated single-player story campaign.",
  summaryEs: "Splatoon es un videojuego de disparos en tercera persona desarrollado por Nintendo EAD y publicado para la consola Wii U. Fue lanzado a nivel mundial el 29 de mayo de 2015 y se trata de la primera entrega de la saga Splatoon.",
  notes: "Decompilation of Splatoon for the Wii U, all credit goes to Nintendo!.",
  notesEs: "Decompilación de Splatoon para Wii U, todo el mérito es de Nintendo.",
};
