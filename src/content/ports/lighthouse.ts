import type { Port } from "@/lib/ports/schema";

export const lighthouse: Port = {
  schema: "port",
  id: "lighthouse",
  title: "Lighthouse",
  game: "Banjo-Kazooie",
  developers: ["Rare"],
  publisher: "Nintendo",
  originalYear: 1998,
  genre: "platformer",
  openSource: true,
  portType: "decompilation",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "1.2.1", date: "2026-10-27" },
  sources: ["https://github.com/HarbourMasters/Lighthouse"],
  discord: "https://discord.gg/Cm2JuQvewN",
  website: "https://www.harbourmasters.org",
  license: { spdx: "CC0-1.0" },
  verified: true,
  verifiedAt: "2026-10-27",
  originalSystems: ["Nintendo 64"],
  features: [
    "ROM and hack extraction sped up by up to 95%",
    "Presets menu and romhack support",
    "Save editor and improved widescreen support",
  ],
  featuresEs: [
    "Extracción de ROM y hacks acelerada hasta un 95%",
    "Menú de ajustes predefinidos y soporte de romhacks",
    "Editor de partidas guardadas y mejor soporte panorámico",
  ],
  summary: "Banjo-Kazooie is a 1998 platform game developed by Rare and published by Nintendo for the Nintendo 64. Controlling the player characters, the bear Banjo and the bird Kazooie, the player attempts to save Banjo's kidnapped sister Tooty from the witch Gruntilda. The player explores nine nonlinear worlds to gather items and progress. Using Banjo and Kazooie's traversal and combat abilities, they complete challenges such as solving puzzles, jumping over obstacles, and defeating bosses.",
  summaryEs: "Banjo-Kazooie es un videojuego de plataformas de 1998 desarrollado por la compañía británica Rare y publicado por Nintendo para Nintendo 64. Controlando a los personajes, el oso Banjo y el pájaro Kazooie, el jugador intenta salvar a la hermana secuestrada de Banjo, Tooty, de la bruja Gruntilda. Se puede explorar nueve mundos no lineales para reunir elementos y progresar. Usando las habilidades transversales y de combate de Banjo y Kazooie, completan desafíos como resolver acertijos, saltar obstáculos y derrotar a jefes.",
  notes:
    "Native PC port of Banjo-Kazooie for the libultraship engine, by the HarbourMasters team. Requires the player's own legally obtained Banjo-Kazooie ROM; the launcher extracts the game data from it.",
  notesEs:
    "Port nativo para PC de Banjo-Kazooie para el motor libultraship, del equipo HarbourMasters. Requiere la ROM de Banjo-Kazooie obtenida legalmente por el jugador; el lanzador extrae los datos del juego a partir de ella.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/HarbourMasters/Lighthouse/releases/download/1.2.2/Lighthouse-Montauk-Charlie-Win64.zip",
      size: "34.9 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/HarbourMasters/Lighthouse/releases/download/1.2.2/Lighthouse-Montauk-Charlie-Mac.zip",
      size: "14.4 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/HarbourMasters/Lighthouse/releases/download/1.2.2/lighthouse.appimage",
      size: "13.0 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Banjo-Kazooie%20(USA).png",
    alt: "Banjo-Kazooie (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Banjo-Kazooie%20(USA).png",
      alt: "Banjo-Kazooie (screenshot)",
      credit: "Libretro",
    },
  ],
};
