import type { Port } from "@/lib/ports/schema";

export const doaxbvRe: Port = {
  schema: "port",
  id: "doaxbv-re",
  title: "Dead or Alive Xtreme Beach Volleyball",
  game: "Dead or Alive Xtreme Beach Volleyball",
  developers: ["NoRain211"],
  publisher: "Tecmo",
  originalYear: 2003,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "macos", "linux"],
  status: "beta",
  release: { version: "0.6.2", date: "2026-11-02" },
  sources: ["https://github.com/NoRain211/doaxvb-re"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["Xbox"],
  related: ["doa3-re"],
  summary: "Dead or Alive Xtreme Beach Volleyball is a 2003 beach volleyball video game developed by Team Ninja and published by Tecmo for the Xbox. It is a spin-off of the Dead or Alive series which otherwise consisted of fighting games. It also marked the first game in the series to have a Mature rating from the Entertainment Software Rating Board due to partial nudity.",
  summaryEs: "Dead or Alive Xtreme Beach Volleyball es un videojuego de la saga de lucha Dead or Alive. lanzado en 2003 exclusivamente para la plataforma Xbox, En esta ocasión es un juego de deportes dedicado al voleibol.",
  notes:
    "Native PC port of Dead or Alive Xtreme Beach Volleyball (Xbox, 2003) built by static recompilation with a hand-written runtime. Requires your own copy of the game. Latest release: v0.5.3.",
  notesEs:
    "Port nativo a PC de Dead or Alive Xtreme Beach Volleyball (Xbox, 2003) mediante recompilación estática con un runtime propio. Requiere tu propia copia del juego. Última release: v0.5.3.",
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/NoRain211/doaxvb-re/releases/download/v0.6.2/DOAXBV-0.6.2-Linux.zip",
      size: "1.6 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/NoRain211/doaxvb-re/releases/download/v0.6.2/DOAXBV-0.6.2-macOS.zip",
      size: "1.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Dead%20or%20Alive%20Xtreme%20Beach%20Volleyball%20(USA).png",
      alt: "Dead or Alive Xtreme Beach Volleyball gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Microsoft%20-%20Xbox/Named_Boxarts/Dead%20or%20Alive%20Xtreme%20Beach%20Volleyball%20(Japan)%20(En,Ja).png",
    alt: "Dead or Alive Xtreme Beach Volleyball (box art)",
    credit: "Box art",
  },
};
