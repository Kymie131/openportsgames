import type { Port } from "@/lib/ports/schema";

export const burnout3Takedawn: Port = {
  schema: "port",
  id: "burnout-3-takedawn",
  title: "TakeDawn (Burnout 3)",
  game: "Burnout 3: Takedown",
  developers: ["xenophobentx"],
  publisher: "Electronic Arts",
  originalYear: 2004,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.2.0", date: "2026-10-17" },
  sources: ["https://github.com/xenophobentx/takedawn"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-21",
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/xenophobentx/takedawn/releases/download/v0.3.1/Takedawn-0.3.1-windows-x64-setup.exe",
      size: "64.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/xenophobentx/takedawn/HEAD/docs/screenshots/takedawn-030-menu-film-blurred-sides.gif",
      alt: "Burnout 3: Takedown port screenshot",
      credit: "xenophobentx/takedawn",
    },
    {
      src: "https://raw.githubusercontent.com/xenophobentx/takedawn/HEAD/docs/screenshots/takedawn-02-race-ultrawide-21x9.jpg",
      alt: "Burnout 3: Takedown port screenshot",
      credit: "xenophobentx/takedawn",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/93/Burnout_3_-_Takedown_Coverart.jpg",
    alt: "Burnout 3: Takedown (box art)",
    credit: "Wikipedia",
  },
  summary: "Burnout 3: Takedown is a 2004 racing video game developed by Criterion Games and published by Electronic Arts. It is the third instalment in the Burnout series, which is characterised by fast-paced arcade racing. A staple of the series is the use of boost, earned through risky driving, to rapidly increase a car's speed. The central mechanic introduced in Burnout 3 is Takedowns, which allow players to slam their opponents until they crash. Takedowns work in conjunction with the boost system by filling up and extending the boost meter.",
  summaryEs: "Burnout 3: Takedown es un videojuego de carreras desarrollado por Criterion Studios y distribuido por Electronic Arts que salió a la venta el 18 de septiembre de 2004 para las plataformas Xbox y PlayStation 2. Es la tercera entrega de la saga Burnout, y la primera en ser distribuida por EA Games tras el cierre de Acclaim, estando este más cuidado en cuanto a gráficos y sonido. La secuela de este juego es Burnout Revenge.",
  notes: "Static recompilation preview of Burnout 3: Takedown for Windows and Steam Deck, with support for a custom soundtrack. This is a separate project from the sp00nznet recompilation.",
  notesEs: "Vista previa de la recompilación estática de Burnout 3: Takedown para Windows y Steam Deck, con soporte de banda sonora personalizada. Es un proyecto distinto de la recompilación de sp00nznet.",
};
