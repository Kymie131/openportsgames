import type { Port } from "@/lib/ports/schema";

export const jnmartin84WipeoutDc: Port = {
  schema: "port",
  id: "jnmartin84-wipeout-dc",
  title: "Wipeout",
  game: "Wipeout",
  developers: ["jnmartin84"],
  publisher: "Psygnosis",
  originalYear: 1995,
  portType: "source-port",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/jnmartin84/wipeout-dc"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  wip: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  summary: "Wipeout 3 is a 1999 racing video game developed by Psygnosis and published by Sony Computer Entertainment for the PlayStation. It is the fourth game and third main instalment in the Wipeout series, following Wipeout 64 (1998), and the third on PlayStation following Wipeout 2097 (1996). It is the first game in the series to be released on neither a Sega or Nintendo console nor personal computers. Players control anti-gravity ships and use weapons to force other contenders out of the race.",
  summaryEs: "El término Wipeout puede referirse a:",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/jnmartin84/wipeout-dc/releases/download/v2-rescuebugfix/wipeoutdc_20260401.tgz",
      size: "311.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Wipeout%20(USA).png",
      alt: "Wipeout gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/wipeout.svg",
    alt: "Wipeout (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Wipeout: source port by jnmartin84 for Windows. Bring your own copy of the game.",
  notesEs: "Wipeout: source port de jnmartin84 para Windows. Aporta tu propia copia del juego.",
};
