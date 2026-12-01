import type { Port } from "@/lib/ports/schema";

export const jonathandc64Demonssoulsrecomp: Port = {
  schema: "port",
  id: "jonathandc64-demonssoulsrecomp",
  title: "Demon's Souls",
  game: "Demon's Souls",
  developers: ["JonathanDC64"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 2009,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "22.1.8-1", date: "2026-10-23" },
  sources: ["https://github.com/JonathanDC64/DemonsSoulsRecomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation 3"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/JonathanDC64/Soulbrandt/releases/download/v0.1.2/DemonsSoulsRecomp-0.1.2-windows.zip",
      size: "9.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_3/master/Named_Snaps/Demon's%20Souls%20(USA).png",
      alt: "Demon's Souls gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/91/Demon%27s_Souls_Cover.jpg",
    alt: "Demon's Souls (box art)",
    credit: "Wikipedia",
  },
  summary: "Demon's Souls is a 2009 action role-playing game developed by FromSoftware and published by Sony Computer Entertainment for the PlayStation 3. It was released in Japan in February 2009, in North America by Atlus in October 2009, and in PAL territories by Namco Bandai Partners in June 2010. The game is referred to as a spiritual successor to FromSoftware's King's Field series.",
  summaryEs: "Demon's Souls es un videojuego de rol de acción en tercera persona desarrollado por la compañía de videojuegos japonesa FromSoftware exclusivamente para la consola PlayStation 3 bajo la supervisión de Japan Studio. Fue distribuido en Japón por Sony Computer Entertainment en febrero de 2009, en Norteamérica por Atlus USA en octubre de 2009 y en Europa por Bandai Namco Games en junio de 2010. El juego es comúnmente descrito como un sucesor espiritual de King's Field, una serie RPG creada también por FromSoftware.",
  notes: "Demon's Souls: static recompilation by JonathanDC64 for Windows. Bring your own copy of the game.",
  notesEs: "Demon's Souls: recompilación estática de JonathanDC64 para Windows. Aporta tu propia copia del juego.",
};
