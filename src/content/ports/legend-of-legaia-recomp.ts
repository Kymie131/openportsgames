import type { Port } from "@/lib/ports/schema";

export const legendOfLegaiaRecomp: Port = {
  schema: "port",
  id: "legend-of-legaia-recomp",
  title: "Legend of Legaia Recompiled",
  game: "Legend of Legaia",
  developers: ["PortsDR"],
  publisher: "Sony Computer Entertainment",
  originalYear: 1998,
  portType: "recompilation",
  genre: "rpg",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/SamSteProjects/legend-of-legaia-recomp"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  summary: "Legend of Legaia is a role-playing video game developed by Prokion and published by Sony Computer Entertainment for the PlayStation. Contrail handled the game's production. It was released in Japan in October 1998, North America in March 1999, and Europe in May 2000. A sequel, Legaia 2: Duel Saga, was released for the PlayStation 2.",
  summaryEs: "Legend of Legaia es un videojuego para la consola PlayStation (PSOne) que en España salió en junio del 2000. El juego llegó a España con dos años de retraso. En Japón salió a la venta el juego a finales de 1998. Legend of Legaia es un juego con gráficos parecidos a Final Fantasy VII y compartía similitudes con esta saga. Tuvo una secuela en 2001 titulado Legaia 2: Duel Saga para la consola PlayStation 2.",
  notes: "Tracked by PortsDR. No public repo is linked yet, and you supply the game files.",
  notesEs: "Seguido por PortsDR. Todavía no hay repo público, y tú aportas los archivos del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Legend%20of%20Legaia%20(Europe).png",
    alt: "Legend of Legaia (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Legend%20of%20Legaia%20(Europe).png",
      alt: "Legend of Legaia (screenshot)",
      credit: "Libretro",
    },
  ],
};
