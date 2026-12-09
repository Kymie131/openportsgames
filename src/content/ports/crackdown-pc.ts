import type { Port } from "@/lib/ports/schema";

export const crackdownPc: Port = {
  schema: "port",
  id: "crackdown-pc",
  title: "Crackdown (PC)",
  game: "Crackdown",
  developers: ["Unowa001"],
  publisher: "Microsoft Game Studios",
  originalYear: 2007,
  portType: "recompilation",
  genre: "open-world",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/Unowa001/crackdown-recomp"],
  license: { spdx: "BSD-3-Clause" },
  verified: false,

  sourceDead: true,
  sourceVerified: true,
  originalSystems: ["Xbox 360"],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/35/Crackdownfinalbox.jpg",
    alt: "Crackdown (box art)",
    credit: "Wikipedia",
  },
  summary: "Crackdown is a 2007 action-adventure game developed by Realtime Worlds and published by Microsoft Game Studios for the Xbox 360. Crackdown was conceived by Realtime Worlds' founder, David Jones, who also created Grand Theft Auto and Lemmings.",
  summaryEs: "Crackdown, lanzado en Japón como Riot Act, es un juego de acción urbana, lanzado el 20 de febrero de 2007 para la Xbox 360. Desarrollado por Realtime Worlds y distribuidor por Microsoft Game Studios. El juego viene de la mente de David Jones, quien ayudó a la creación de Grand Theft Auto y Lemmings. Un número limitado de las versiones lanzadas en América del Norte vienen con una invitación para la beta multijugador de Halo 3. El motor gráfico usa físicas realistas y un nuevo estilo de cel-shading.",
  notes: "Crackdown (Microsoft Game Studios, 2007) running on Windows through static recompilation. Latest release: v1.0.0. You need your own copy of the game.",
  notesEs: "Crackdown (Microsoft Game Studios, 2007) en Windows mediante recompilación estática. Última release: v1.0.0. Necesitas tu propia copia del juego.",
};
