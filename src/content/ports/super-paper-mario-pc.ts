import type { Port } from "@/lib/ports/schema";

export const superPaperMarioPc: Port = {
  schema: "port",
  id: "super-paper-mario-pc",
  title: "Super Paper Mario (PC)",
  game: "Super Paper Mario",
  developers: ["josiahg2502-glitch"],
  publisher: "Intelligent Systems",
  originalYear: 2007,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.8", date: "2026-11-01" },
  sources: ["https://github.com/josiahg2502-glitch/NewSuperPaperBros"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/josiahg2502-glitch/NewSuperPaperBros/releases/download/v1.0.8/NewSuperPaperBros.zip",
      size: "356.1 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/josiahg2502-glitch/NewSuperPaperBros/releases/download/v1.0.8/NewSuperPaperBros-linux.tar.gz",
      size: "334.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/josiahg2502-glitch/NewSuperPaperBros/HEAD/wiicompiled/docs/screenshots/android-title.webp",
      alt: "Super Paper Mario port screenshot",
      credit: "josiahg2502-glitch/NewSuperPaperBros",
    },
    {
      src: "https://raw.githubusercontent.com/josiahg2502-glitch/NewSuperPaperBros/HEAD/wiicompiled/docs/screenshots/windows-lan-couch-toggle.png",
      alt: "Super Paper Mario port screenshot",
      credit: "josiahg2502-glitch/NewSuperPaperBros",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/c/c9/Super_Paper_Mario_cover.jpg",
    alt: "Super Paper Mario (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Paper Mario is a 2007 action role-playing game developed by Intelligent Systems and published by Nintendo for the Wii. It is the third installment in the Paper Mario series following Paper Mario: The Thousand-Year Door (2004), and the first Mario game on the Wii. The game follows Mario, Peach, Bowser, and Luigi as they attempt to collect Pure Hearts and stop Count Bleck and his minions from destroying the universe.",
  summaryEs: "Super Paper Mario es un videojuego de rol de acción (RPG) de 2007 desarrollado por Intelligent Systems y publicado por Nintendo para Wii. Es la tercera entrega de la serie Paper Mario y el primero de la saga Mario que se lanza para Wii. El juego sigue a Mario, Peach, Bowser y Luigi mientras intentan recolectar los Corazones Puros y evitar que el Conde Cenizo y sus secuaces destruyan el universo.",
  notes: "Super Paper Mario (Intelligent Systems, 2007) running on Windows through static recompilation. Latest release: v1.0.3. You need your own copy of the game.",
  notesEs: "Super Paper Mario (Intelligent Systems, 2007) en Windows mediante recompilación estática. Última release: v1.0.3. Necesitas tu propia copia del juego.",
};
