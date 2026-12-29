import type { Port } from "@/lib/ports/schema";

export const tyrianGba: Port = {
  schema: "port",
  id: "tyrian-gba",
  title: "Tyrian (GBA)",
  game: "Tyrian",
  developers: ["erspicu"],
  publisher: "Epic MegaGames",
  originalYear: 1995,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "freeware",
  platforms: ["gba"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/erspicu/TyrianGbaPoc"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["MS-DOS"],
  summary:
    "Tyrian is a vertically scrolling shooter developed by Eclipse Software and published by Epic MegaGames for MS-DOS in 1995. It is known for its dense bullet patterns, upgradeable ship and multi-episode campaign.",
  summaryEs:
    "Tyrian es un shooter de desplazamiento vertical desarrollado por Eclipse Software y publicado por Epic MegaGames para MS-DOS en 1995. Destaca por su densa lluvia de proyectiles, la nave mejorable y su campaña por episodios.",
  notes:
    "Source-driven GBA port built from OpenTyrian behaviour and the original Tyrian 2.1 data. It reproduces the PC campaign, three scrolling background layers, 128 OAM sprites and a nine-channel OPL2 soundtrack; the v90 build uses LOW detail at normal speed. Requires legally obtained Tyrian data to build.",
  notesEs:
    "Port para GBA guiado por el código de OpenTyrian y los datos originales de Tyrian 2.1. Reproduce la campaña de PC, tres capas de fondo con scroll, 128 sprites OAM y una banda sonora OPL2 de nueve canales; la build v90 usa detalle LOW a velocidad normal. Para compilarlo hacen falta los datos de Tyrian obtenidos legalmente.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/DOS/master/Named_Boxarts/Tyrian%20(1995).png",
    alt: "Tyrian (box art)",
    credit: "libretro",
  },
};
