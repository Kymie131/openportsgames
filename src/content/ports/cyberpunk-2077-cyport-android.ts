import type { Port } from "@/lib/ports/schema";

export const cyberpunk2077CyportAndroid: Port = {
  schema: "port",
  id: "cyberpunk-2077-cyport-android",
  title: "Cyberpunk 2077 (CyPort-Android)",
  game: "Cyberpunk 2077",
  developers: ["K1rAQu"],
  publisher: "CD Projekt",
  originalYear: 2020,
  portType: "source-port",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.1.298", date: "2026-12-07" },
  sources: ["https://github.com/K1rAQu/CyPort-Android"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 4", "Windows"],
  summary:
    "Cyberpunk 2077 is a 2020 role-playing video game published by CD Projekt for PlayStation 4 and Windows.",
  summaryEs:
    "Cyberpunk 2077 es un videojuego de rol de 2020 publicado por CD Projekt para PlayStation 4 y Windows.",
  notes: "Fan-made source port of Cyberpunk 2077. Requires your own copy of the game.",
  notesEs:
    "Proyecto amateur: port del código fuente de Cyberpunk 2077. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/cyberpunk-2077.svg",
    alt: "Cyberpunk 2077 (generated cover)",
    credit: "OpenPortsGames",
  },
};
