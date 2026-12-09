import type { Port } from "@/lib/ports/schema";

export const c12FinalResistanceRecomp: Port = {
  schema: "port",
  id: "c12-final-resistance-recomp",
  title: "C-12: Final Resistance (Recomp)",
  game: "C-12: Final Resistance",
  developers: ["spartaque12"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2001,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.5", date: "2026-12-01" },
  sources: ["https://github.com/spartaque12/c12-recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation"],
  summary:
    "C-12: Final Resistance is a 2001 action-adventure game developed by SCE Cambridge Studio and published by Sony Computer Entertainment for PlayStation. Resistance fighter Liam fights an alien invasion.",
  summaryEs:
    "C-12: Final Resistance es un juego de acción y aventura de 2001 desarrollado por SCE Cambridge Studio y publicado por Sony Computer Entertainment para PlayStation. El resistente Liam lucha contra una invasión alienígena.",
  notes:
    "Native Windows recompilation with widescreen, smooth 50 FPS, HD textures, mouse/keyboard, save states and VR mods. Requires your own disc.",
  notesEs:
    "Recompilación nativa para Windows con pantalla ancha, 50 FPS suaves, texturas HD, teclado/ratón, save states y mods VR. Requiere tu propio disco.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/8a/C-12_-_Final_Resistance_Coverart.png",
    alt: "C-12: Final Resistance (box art)",
    credit: "Wikipedia",
  },
};
