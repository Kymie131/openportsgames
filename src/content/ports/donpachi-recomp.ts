import type { Port } from "@/lib/ports/schema";

export const donpachiRecomp: Port = {
  schema: "port",
  id: "donpachi-recomp",
  title: "DonPachi Recomp",
  game: "DonPachi",
  developers: ["CapsLock4284"],
  publisher: "Cave",
  originalYear: 1995,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.17.0", date: "2026-11-28" },
  sources: ["https://github.com/CapsLock4284/DonPachi-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Arcade"],
  summary:
    "DonPachi is a 1995 vertically scrolling shooter developed and published by Cave for arcades. It is the first game in the DonPachi series and a precursor to bullet-hell shooters.",
  summaryEs:
    "DonPachi es un shooter de desplazamiento vertical de 1995 desarrollado y publicado por Cave para arcades. Es el primer juego de la serie DonPachi y un precursor de los bullet hell.",
  notes: "Native recompilation of the arcade game for Windows. Requires your own ROM set.",
  notesEs:
    "Recompilación nativa del juego arcade para Windows. Requiere tu propio conjunto de ROMs.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/CapsLock4284/DonPachi-Recomp/HEAD/docs/screenshots/area3.png",
      alt: "DonPachi port screenshot",
      credit: "CapsLock4284/DonPachi-Recomp",
    },
    {
      src: "https://raw.githubusercontent.com/CapsLock4284/DonPachi-Recomp/HEAD/docs/screenshots/area4.png",
      alt: "DonPachi port screenshot",
      credit: "CapsLock4284/DonPachi-Recomp",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/FBNeo_-_Arcade_Games/master/Named_Boxarts/DonPachi%20(Hong%20Kong).png",
    alt: "DonPachi (box art)",
    credit: "libretro",
  },
};
