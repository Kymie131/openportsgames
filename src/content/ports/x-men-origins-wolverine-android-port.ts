import type { Port } from "@/lib/ports/schema";

export const xMenOriginsWolverineAndroidPort: Port = {
  schema: "port",
  id: "x-men-origins-wolverine-android-port",
  title: "X-Men Origins: Wolverine (Android Port)",
  game: "X-Men Origins: Wolverine",
  developers: ["Dracula-Reborn"],
  publisher: "Activision",
  originalYear: 2009,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.0.0", date: "2026-12-01" },
  sources: ["https://github.com/Dracula-Reborn/XMen-Origins-Wolverine-Android"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox 360"],
  summary:
    "X-Men Origins: Wolverine is a 2009 action-adventure video game published by Activision for Xbox 360.",
  summaryEs: "X-Men Origins: Wolverine es un videojuego de acción y aventura de 2009 publicado por Activision para Xbox 360.",
  notes: "Fan-made source port of X-Men Origins: Wolverine. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: port del código fuente de X-Men Origins: Wolverine. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/x-men-origins-wolverine.svg",
    alt: "X-Men Origins: Wolverine (generated cover)",
    credit: "OpenPortsGames",
  },
};
