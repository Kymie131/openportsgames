import type { Port } from "@/lib/ports/schema";

export const deadOrAliveXtremeBeachVolleyballAndroid: Port = {
  schema: "port",
  id: "dead-or-alive-xtreme-beach-volleyball-android",
  title: "Dead or Alive Xtreme Beach Volleyball · Android",
  game: "Dead or Alive: Xtreme Beach Volleyball",
  developers: ["Wannamingo"],
  publisher: "Tecmo",
  originalYear: 2003,
  portType: "source-port",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.4.2-ru-USA6-Beach", date: "2026-10-12" },
  sources: ["https://github.com/Wannamingo/DoAXBV"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/Wannamingo/DoAXBV/releases/download/v0.4.2-ru-USA6-Beach/DOAXBV.apk",
      size: "49.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Wannamingo/DoAXBV/HEAD/docs/images/screenshots/settings.png",
      alt: "Dead or Alive: Xtreme Beach Volleyball port screenshot",
      credit: "Wannamingo/DoAXBV",
    },
    {
      src: "https://raw.githubusercontent.com/Wannamingo/DoAXBV/HEAD/docs/images/screenshots/title-screen.png",
      alt: "Dead or Alive: Xtreme Beach Volleyball port screenshot",
      credit: "Wannamingo/DoAXBV",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/8d/Doaxbvbox.jpg",
    alt: "Dead or Alive: Xtreme Beach Volleyball (box art)",
    credit: "Wikipedia",
  },
  summary: "Dead or Alive Xtreme Beach Volleyball is a 2003 beach volleyball video game developed by Team Ninja and published by Tecmo for the Xbox. It is a spin-off of the Dead or Alive series which otherwise consisted of fighting games. It also marked the first game in the series to have a Mature rating from the Entertainment Software Rating Board due to partial nudity.",
  summaryEs: "Dead or Alive Xtreme Beach Volleyball es un videojuego de la saga de lucha Dead or Alive. lanzado en 2003 exclusivamente para la plataforma Xbox, En esta ocasión es un juego de deportes dedicado al voleibol.",
  notes: "Dead or Alive: Xtreme Beach Volleyball (Tecmo, 2003) for Android (source port). Latest release: v0.4.2-ru-USA6-Beach. Needs your own copy of the game.",
  notesEs: "Dead or Alive: Xtreme Beach Volleyball (Tecmo, 2003) para Android (port de código). Última release: v0.4.2-ru-USA6-Beach. Necesita tu propia copia del juego.",
};
