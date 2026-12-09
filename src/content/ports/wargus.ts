import type { Port } from "@/lib/ports/schema";

export const wargusPort: Port = {
  schema: "port",
  id: "wargus",
  title: "Wargus",
  game: "Warcraft II",
  developers: ["Wargus contributors"],
  publisher: "Blizzard Entertainment",
  originalYear: 1995,
  genre: "strategy",
  openSource: true,
  portType: "source-port",
  platforms: ["windows"],
  status: "beta",
  release: { version: "3.3.2", date: "2022-08-10" },
  sources: ["https://github.com/wargus/wargus"],
  discord: "https://discord.gg/dQGxaw3QfB",
  license: { spdx: "GPL-2.0" },
  verified: true,
  verifiedAt: "2026-10-01",
  originalSystems: ["MS-DOS"],
  summary: "Warcraft is a fantasy video game series and media franchise created by Blizzard Entertainment. The series consists of six core games: Warcraft: Orcs & Humans (1994), Warcraft II: Tides of Darkness (1995), Warcraft III: Reign of Chaos (2002), World of Warcraft (2004), Hearthstone (2014), and Warcraft Rumble (2023). Initially a real-time strategy (RTS) series, Warcraft expanded into other game genres beginning with World of Warcraft, a highly influential massively multiplayer online role-playing game (MMORPG).",
  summaryEs: "Warcraft es una marca comercial de Blizzard Entertainment que ha sido ampliamente difundida y diversificada a partir del videojuego Warcraft: Orcs & Humans (1994), uno de los primeros en su género. Por extensión también implica a la marca World of Warcraft, que nace del videojuego de rol multijugador masivo en línea -por sus siglas en inglés, MMORPG- del mismo nombre.",
  notes:
    "Engine reimplementation for Warcraft II, intended to be compatible with the retail data files.",
  notesEs:
    "Reimplementación del motor de Warcraft II, pensada para ser compatible con los archivos de datos comerciales.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Wargus/wargus/releases/download/v3.3.2/Wargus-3.3.2.exe",
      size: "44.8 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/Wargus/wargus/releases/download/v3.3.2/Wargus-portable-3.3.2.exe",
      size: "44.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/DOS/master/Named_Boxarts/Warcraft%20II%20-%20Tides%20of%20Darkness.png",
    alt: "Warcraft II (box art)",
    credit: "Box art",
  },
};
