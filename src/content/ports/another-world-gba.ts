import type { Port } from "@/lib/ports/schema";

export const anotherWorldGba: Port = {
  schema: "port",
  id: "another-world-gba",
  title: "Another World (GBA)",
  game: "Another World",
  developers: ["Cyril Cogordan"],
  publisher: "Delphine Software",
  originalYear: 1991,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: "2.1", date: "2005-04-28" },
  sources: [
    "https://www.anotherworld.fr/anotherworld_uk/page_versions.htm",
    "https://www.gbadev.org/demos.php?showinfo=1279",
  ],
  license: { spdx: "NOASSERTION", note: "freeware release; source and assets not open" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Amiga"],
  summary:
    "Another World is a 1991 cinematic platformer designed by Eric Chahi and published by Delphine Software. A physicist is transported to an alien world and must escape with the help of a friendly alien.",
  summaryEs:
    "Another World es un plataformas cinemático de 1991 diseñado por Eric Chahi y publicado por Delphine Software. Un físico es transportado a un mundo alienígena y debe escapar con la ayuda de un alienígena.",
  notes:
    "GBA conversion by Cyril Foxy Cogordan, reverse-engineered from the Atari ST version and finished with Eric Chahi's support. The freeware ROM runs on hardware or emulators; source code and original assets are not distributed.",
  notesEs:
    "Conversión para GBA de Cyril Foxy Cogordan, reconstruida por ingeniería inversa desde la versión de Atari ST y terminada con el apoyo de Eric Chahi. La ROM freeware funciona en hardware o emulador; el código y los recursos originales no se distribuyen.",
  cover: {
    src: "https://openportsgames.com/covers/generated/another-world.svg",
    alt: "Another World (generated cover)",
    credit: "OpenPortsGames",
  },
};
