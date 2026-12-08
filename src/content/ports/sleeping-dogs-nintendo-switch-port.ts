import type { Port } from "@/lib/ports/schema";

export const sleepingDogsNintendoSwitchPort: Port = {
  schema: "port",
  id: "sleeping-dogs-nintendo-switch-port",
  title: "Sleeping Dogs (Nintendo Switch port)",
  game: "Sleeping Dogs",
  developers: ["BanhMi93P"],
  publisher: "Square Enix",
  originalYear: 2012,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch"],
  status: "beta",
  release: { version: "1.0.6", date: "2026-12-02" },
  sources: ["https://github.com/BanhMi93P/sleeping-dogs-nx"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox 360"],
  summary:
    "Sleeping Dogs is a 2012 action-adventure video game published by Square Enix for Xbox 360.",
  summaryEs: "Sleeping Dogs es un videojuego de acción y aventura de 2012 publicado por Square Enix para Xbox 360.",
  notes: "Fan-made source port of Sleeping Dogs. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: port del código fuente de Sleeping Dogs. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/sleeping-dogs.svg",
    alt: "Sleeping Dogs (generated cover)",
    credit: "OpenPortsGames",
  },
};
