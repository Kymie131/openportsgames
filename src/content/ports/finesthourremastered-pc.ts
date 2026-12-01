import type { Port } from "@/lib/ports/schema";

export const finesthourremasteredPc: Port = {
  schema: "port",
  id: "finesthourremastered-pc",
  title: "Finest Hour Remastered",
  game: "Call of Duty: Finest Hour",
  developers: ["crazyriddler"],
  publisher: "Activision",
  originalYear: 2004,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "stable",
  release: { version: null, date: null },
  sources: ["https://github.com/crazyriddler/FinestHourRemastered"],
  license: { spdx: "NOASSERTION", note: "no license file in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-21",
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/crazyriddler/FinestHourRemastered/releases/download/update/FinestHourRemasteredUpdate.exe",
      size: "258.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Call%20of%20Duty%20-%20Finest%20Hour%20(USA).png",
      alt: "Call of Duty: Finest Hour gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/31/Codfhbox.jpg",
    alt: "Call of Duty: Finest Hour (box art)",
    credit: "Wikipedia",
  },
  summary: "Call of Duty: Finest Hour is a 2004 first-person shooter video game developed by Spark Unlimited and published by Activision for GameCube, PlayStation 2, and Xbox. It is the first console installment of the Call of Duty series.",
  summaryEs: "Call of duty: Finest Hour es un videojuego de disparos en primera persona y spin-off del primer Call of Duty, que pone de escenario nuevamente la Segunda Guerra Mundial. Es el tercer videojuego de esta exitosa serie y el primero que da el salto a las consolas PlayStation 2, Gamecube, y Xbox.",
  notes: "Static recompilation of Call of Duty: Finest Hour (Xbox) with Direct3D 12, mouse and keyboard, up to 360 FPS, widescreen and optional remastered graphics. Bring your own game.",
  notesEs: "Recompilación estática de Call of Duty: Finest Hour (Xbox) con Direct3D 12, ratón y teclado, hasta 360 FPS, pantalla ancha y gráficos remasterizados opcionales. Aporta tu propia copia del juego.",
};
