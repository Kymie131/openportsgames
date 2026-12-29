import type { Port } from "@/lib/ports/schema";

export const gbaDoom: Port = {
  schema: "port",
  id: "gba-doom",
  title: "GBA Doom",
  game: "Doom",
  developers: ["doomhack"],
  publisher: "id Software",
  originalYear: 1993,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: "3.1", date: "2026-10-22" },
  sources: ["https://github.com/doomhack/GBADoom"],
  license: { spdx: "GPL-2.0", note: "prBoom engine is GPL-2.0; no separate license file" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["MS-DOS"],
  summary:
    "Doom is a 1993 first-person shooter developed by id Software. A marine fights through demon-infested bases on Mars and in Hell, using an arsenal of weapons and finding secret areas.",
  summaryEs:
    "Doom es un shooter en primera persona de 1993 desarrollado por id Software. Un marine se abre paso por bases infestadas de demonios en Marte y el infierno, con un arsenal de armas y áreas secretas.",
  notes:
    "Port of prBoom to the GBA. The renderer keeps Doom's distance lighting and full-resolution floors and ceilings, and supports Shareware, Retail, Ultimate and Doom II IWADs; a prebuilt ROM with the shareware episode is included. Frame rate varies with scene complexity.",
  notesEs:
    "Port de prBoom para GBA. El renderizador conserva la iluminación por distancia y los suelos y techos a resolución completa, y admite los IWAD Shareware, Retail, Ultimate y Doom II; incluye una ROM precompilada con el episodio shareware. La tasa de frames varía según la escena.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/DOS/master/Named_Boxarts/DOOM%20(1993).png",
    alt: "Doom (box art)",
    credit: "libretro",
  },
};
