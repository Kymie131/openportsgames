import type { Port } from "@/lib/ports/schema";

export const lightningReturnsAndroid: Port = {
  schema: "port",
  id: "lightning-returns-android",
  title: "Lightning Returns: Final Fantasy XIII (Android)",
  game: "Lightning Returns: Final Fantasy XIII",
  developers: ["Lazaer-YZY"],
  publisher: "Square Enix",
  originalYear: 2013,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.2.6", date: "2026-11-25" },
  sources: ["https://github.com/Lazaer-YZY/ff13-lr-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "Lightning Returns: Final Fantasy XIII is a 2013 action role-playing game developed and published by Square Enix. Lightning must save the world of Nova Chrysalia before it ends.",
  summaryEs:
    "Lightning Returns: Final Fantasy XIII es un juego de rol de acción de 2013 desarrollado y publicado por Square Enix. Lightning debe salvar el mundo de Nova Chrysalia antes de que termine.",
  notes:
    "Static recompilation of the Xbox 360 version for Android arm64. Requires your own copy of the game.",
  notesEs:
    "Recompilación estática de la versión de Xbox 360 para Android arm64. Requiere tu propia copia del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/1d/Lightning_Returns_Final_Fantasy_XIII_Cover_Art.png",
    alt: "Lightning Returns: Final Fantasy XIII (box art)",
    credit: "Wikipedia",
  },
};
