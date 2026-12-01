import type { Port } from "@/lib/ports/schema";

export const Klonoa2LunateasVeil: Port = {
  schema: "port",
  id: "klonoa-2-lunateas-veil",
  title: "Klonoa 2: Lunatea's Veil",
  game: "Klonoa 2: Lunatea's Veil",
  developers: ["entriphy"],
  publisher: "Namco",
  originalYear: 2001,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/entriphy/kl2_lv_decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Klonoa%202%20-%20Lunatea's%20Veil%20(USA).png",
      alt: "Klonoa 2: Lunatea's Veil gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Klonoa%202%20-%20Lunatea's%20Veil%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Klonoa 2: Lunatea's Veil (box art)",
    credit: "Box art",
  },
  summary: "Klonoa 2: Lunatea's Veil is a 2001 platform game developed and published by Namco for the PlayStation 2. It is the third installment in the Klonoa series and a sequel to Klonoa: Moonlight Museum (1999). The game puts players in the role of Klonoa, who, along with a new cast of friends, has stumbled into another adventure, this time to save the world of Lunatea and help unveil the mysteries of the enchanted world. The game features gameplay inspired by the original Klonoa with 2D side-scrolling in a 3D-rendered environment.",
  summaryEs: "Klonoa 2: Lunatea's Veil es un videojuego lanzado por Namco en el 2001 exclusivamente para PlayStation 2. Es secuela del juego de 1997, Klonoa: Door to Phantomile. Estaba previsto que este juego también estuviese para Nintendo GameCube, pero fue cancelado por razones desconocidas.",
  notes: "Decompilation project for Klonoa 2: Lunatea's Veil (PS2).",
  notesEs: "Proyecto de decompilación de Klonoa 2: Lunatea's Veil (PS2).",
};
