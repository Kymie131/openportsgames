import type { Port } from "@/lib/ports/schema";

export const digimonWorld3Recomp: Port = {
  schema: "port",
  id: "digimon-world-3-recomp",
  title: "Digimon World 3 (PC)",
  game: "Digimon World 3",
  developers: ["MikeRavenelle"],
  publisher: "Bandai",
  originalYear: 2002,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos"],
  status: "alpha",
  release: { version: "0.0.1", date: "2026-10-22" },
  sources: ["https://github.com/MikeRavenelle/DigimonWorld3-Recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["digimon-world-recomp","digimon-world-2-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/ArmDucks/DigimonWorld3-Recomp/releases/download/v0.0.1/DW3Recomp-v0.0.1-windows-x64.zip",
      size: "101.6 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/ArmDucks/DigimonWorld3-Recomp/releases/download/v0.0.1/DW3Recomp-v0.0.1-linux-x64.tar.gz",
      size: "96.8 MB",
    },
    {
      label: "Linux arm64",
      url: "https://github.com/ArmDucks/DigimonWorld3-Recomp/releases/download/v0.0.1/DW3Recomp-v0.0.1-linux-arm64.tar.gz",
      size: "93.7 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/ArmDucks/DigimonWorld3-Recomp/releases/download/v0.0.1/DW3Recomp-v0.0.1-macos-arm64.tar.gz",
      size: "87.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Digimon%20World%203%20(USA).png",
      alt: "Digimon World 3 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/43/Digimonworld3boxart.jpg",
    alt: "Digimon World 3 (box art)",
    credit: "Wikipedia",
  },
  summary: "Digimon World 3 , also known as Digimon World 2003 in Europe and Australia, is a role-playing video game for the PlayStation developed by BEC and Boom Corp, and published by Bandai. It is the third installment in the Digimon World series and it was first released in June 2002 in North America and then in July 2002 in Japan and November 2002 in Europe. The game tells the story of Junior, who begins playing an MMORPG called \"Digimon Online\" with his friends, but when terrorists attack, Junior and the other players are trapped within the game and must find a way out using his Digimon partners.",
  summaryEs: "Digimon World 3 es el tercer videojuego lanzado por Bandai para continuar la saga DW.",
  notes: "Static recompilation of Digimon World 3 (PlayStation, 2002, NTSC-U SLUS-01436): the main executable and all 263 overlays are translated ahead of time to C and linked against a reimplementation. Widescreen, HD backgrounds and gamepad support. Requires your own copy. Latest tag: models-v1.",
  notesEs: "Recompilación estática de Digimon World 3 (PlayStation, 2002, NTSC-U SLUS-01436): el ejecutable principal y las 263 overlays se traducen previamente a C y se enlazan contra una reimplementación. Widescreen, fondos en HD y soporte de mando. Requiere tu propia copia. Último tag: models-v1.",
};
