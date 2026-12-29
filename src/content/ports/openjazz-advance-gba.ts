import type { Port } from "@/lib/ports/schema";

export const openjazzAdvanceGba: Port = {
  schema: "port",
  id: "openjazz-advance-gba",
  title: "OpenJazz Advance (GBA)",
  game: "Jazz Jackrabbit",
  developers: ["Berobloom"],
  publisher: "Epic MegaGames",
  originalYear: 1994,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/berobloom/openjazz-advance"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["MS-DOS"],
  summary:
    "Jazz Jackrabbit is a 1994 run-and-gun platformer developed and published by Epic MegaGames for MS-DOS. Jazz fights through themed planets to rescue Eva Earlong from the villain Devan Shell.",
  summaryEs:
    "Jazz Jackrabbit es un plataformas de acción de 1994 desarrollado y publicado por Epic MegaGames para MS-DOS. Jazz recorre planetas temáticos para rescatar a Eva Earlong del villano Devan Shell.",
  notes:
    "GBA fork of OpenJazz that runs the original engine on GBA hardware. The port pre-bakes graphics and Maxmod audio, adds SRAM saves and GBA menus, and streams levels within the console's 256 KB of RAM. Requires the original Jazz Jackrabbit data files.",
  notesEs:
    "Fork de OpenJazz para GBA que ejecuta el motor original en el hardware de GBA. Preconvierte gráficos y audio para Maxmod, añade guardado SRAM y menús, y carga los niveles dentro de los 256 KB de RAM. Requiere los archivos de datos originales de Jazz Jackrabbit.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/DOS/master/Named_Boxarts/Jazz%20Jackrabbit%20(1994).png",
    alt: "Jazz Jackrabbit (box art)",
    credit: "libretro",
  },
};
