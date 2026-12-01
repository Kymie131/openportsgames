import type { Port } from "@/lib/ports/schema";

export const infamous2Pc: Port = {
  schema: "port",
  id: "infamous-2-pc",
  title: "inFAMOUS 2 (PC)",
  game: "inFAMOUS 2",
  developers: ["ThiagoFraga761"],
  publisher: "Sucker Punch Productions",
  originalYear: 2011,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/ThiagoFraga761/infamous2-pc"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 3"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/ThiagoFraga761/infamous2-pc/HEAD/docs/screenshots/social-preview.jpg",
      alt: "inFAMOUS 2 port screenshot",
      credit: "ThiagoFraga761/infamous2-pc",
    },
    {
      src: "https://raw.githubusercontent.com/ThiagoFraga761/infamous2-pc/HEAD/docs/screenshots/01-pier.jpg",
      alt: "inFAMOUS 2 port screenshot",
      credit: "ThiagoFraga761/infamous2-pc",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/db/Infamous_2.png",
    alt: "inFAMOUS 2 (box art)",
    credit: "Wikipedia",
  },
  summary: "Infamous 2 is a 2011 action-adventure video game developed by Sucker Punch Productions and published by Sony Computer Entertainment for the PlayStation 3. The second installment in the Infamous series, it is the sequel to the 2009 video game Infamous.",
  summaryEs: "Infamous 2 es un videojuego de acción y aventura hack & slash de mundo abierto desarrollado por Sucker Punch Productions y publicado por Sony Computer Entertainment para la PlayStation 3. La segunda entrega de la serie inFAMOUS, es la secuela del videojuego inFAMOUS de 2009.",
  notes: "inFAMOUS 2 (Sucker Punch Productions, 2011) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "inFAMOUS 2 (Sucker Punch Productions, 2011) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
