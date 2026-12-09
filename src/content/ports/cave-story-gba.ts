import type { Port } from "@/lib/ports/schema";

export const caveStoryGba: Port = {
  schema: "port",
  id: "cave-story-gba",
  title: "Cave Story (GBA)",
  game: "Cave Story",
  developers: ["tilderain"],
  publisher: "Studio Pixel",
  originalYear: 2004,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "freeware",
  platforms: ["gba"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/tilderain/cave-story-gba"],
  license: { spdx: "MIT", note: "MIT/GPL-3.0 code; art and music keep their own terms" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["Microsoft Windows"],
  summary:
    "Cave Story is a 2004 Metroidvania platformer created by Daisuke Amaya and released as freeware for Windows. Quote, an amnesiac robot, explores a floating island and fights the forces of the Doctor.",
  summaryEs:
    "Cave Story es un plataformas metroidvania de 2004 creado por Daisuke Amaya y distribuido como freeware para Windows. Quote, un robot amnésico, explora una isla flotante y se enfrenta a las fuerzas del Doctor.",
  notes:
    "GBA port of the Cave Story Mega Drive homebrew by andwn. The whole game is playable, with the original and SNES-style soundtracks, save support and GBA button mapping; release GBA0.90b still has minor graphical bugs.",
  notesEs:
    "Port para GBA del homebrew Cave Story Mega Drive de andwn. El juego completo es jugable, con la banda sonora original y la de estilo SNES, guardado y controles de GBA; la versión GBA0.90b aún tiene pequeños fallos gráficos.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/83/Cave_Story_title_screen.png",
    alt: "Cave Story (box art)",
    credit: "Wikipedia",
  },
};
