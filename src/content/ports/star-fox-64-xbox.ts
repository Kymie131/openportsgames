import type { Port } from "@/lib/ports/schema";

export const starFox64Xbox: Port = {
  schema: "port",
  id: "star-fox-64-xbox",
  title: "Star Fox 64 (Xbox)",
  game: "Star Fox 64",
  developers: ["Team-Resurgent"],
  publisher: "Nintendo",
  originalYear: 1997,
  portType: "decompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["xbox"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Team-Resurgent/Star-Fox-64-X"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Team-Resurgent/Star-Fox-64-X/HEAD/media/screenshot1.png",
      alt: "Star Fox 64 port screenshot",
      credit: "Team-Resurgent/Star-Fox-64-X",
    },
    {
      src: "https://raw.githubusercontent.com/Team-Resurgent/Star-Fox-64-X/HEAD/media/screenshot2.png",
      alt: "Star Fox 64 port screenshot",
      credit: "Team-Resurgent/Star-Fox-64-X",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/63/StarFox64_N64_Game_Box.jpg",
    alt: "Star Fox 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Star Fox 64, known as Lylat Wars in PAL regions, is a 1997 rail shooter game developed and published by Nintendo for the Nintendo 64. It is the second Star Fox game, following Star Fox (1993) for the Super Nintendo Entertainment System (SNES). It was the first Nintendo 64 game to support the Rumble Pak, which initially came bundled with retail copies.",
  summaryEs: "Star Fox 64 es un rail shooter de combates aéreos para la consola Nintendo 64. Es un reboot del juego Star Fox para Super Nintendo y es el único juego de la serie de Star Fox desarrollado para Nintendo 64. Apareció en 1997, formando parte del grupo de juegos que salieron junto al Nintendo 64. Se comercializó acompañado del accesorio \"Rumble Pak\", el cual hacía vibrar al mando, lo cual fue toda una novedad. El juego vendió 4 millones de copias desde su lanzamiento, convirtiéndolo en uno de los mejores juegos vendidos para la consola.",
  notes: "Star Fox 64 (Nintendo, 1997) running on xbox through decompilation. You need your own copy of the game.",
  notesEs: "Star Fox 64 (Nintendo, 1997) en xbox mediante decompilación. Necesitas tu propia copia del juego.",
};
