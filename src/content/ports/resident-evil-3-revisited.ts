import type { Port } from "@/lib/ports/schema";

export const residentEvil3Revisited: Port = {
  schema: "port",
  id: "resident-evil-3-revisited",
  title: "RE-Visited (Resident Evil 3)",
  game: "Resident Evil 3: Nemesis",
  developers: ["BrazilianHobbyist"],
  publisher: "Capcom",
  originalYear: 1999,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "stable",
  release: { version: "1.7.0", date: "2026-10-20" },
  sources: ["https://github.com/BrazilianHobbyist/Project-RE-Visited-RE3"],
  license: { spdx: "NOASSERTION", note: "no license file in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-21",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/BrazilianHobbyist/Project-RE-Visited-RE3/releases/download/v2.3.0/Project_RE_Visited_Resident_Evil_3_v2.3.0_Win64.zip",
      size: "40.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Resident%20Evil%203%20-%20Nemesis%20(USA).png",
      alt: "Resident Evil 3: Nemesis gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a5/Resident_Evil_3_Cover.jpg",
    alt: "Resident Evil 3: Nemesis (box art)",
    credit: "Wikipedia",
  },
  summary: "Resident Evil 3: Nemesis is a 1999 survival horror game developed and published by Capcom for the PlayStation. It takes place almost concurrently with the events of Resident Evil 2. The player controls the former elite agent Jill Valentine as she escapes from Raccoon City, which has been overrun by zombies. The game uses the same engine as its predecessors and features 3D models over pre-rendered backgrounds with fixed camera angles. Choices through the game affect how the story unfolds and which ending is achieved.",
  summaryEs: "Resident Evil 3: Nemesis —cuyo título original es Biohazard 3: Last Escape es un videojuego de acción-aventura de terror y supervivencia desarrollado y distribuido por Capcom originalmente para PlayStation. Es el tercer juego de la serie Resident Evil y tiene lugar casi al mismo tiempo que los eventos de Resident Evil 2. El jugador debe controlar a la exagente de élite Jill Valentine mientras escapa de Raccoon City, que ha sido invadida por zombies. El juego utiliza el mismo motor que sus predecesores y presenta modelos 3D sobre fondos prerenderizados con ángulos de cámara fijos.",
  notes: "Native PC port of Resident Evil 3: Nemesis with an improved 3D renderer, modern controls and widescreen support. Separate from the alexbeavs PS1 recompilation already catalogued.",
  notesEs: "Port nativo para PC de Resident Evil 3: Nemesis con renderizador 3D mejorado, controles modernos y soporte de pantalla ancha. Es distinto de la recompilación de alexbeavs ya catalogada.",
};
