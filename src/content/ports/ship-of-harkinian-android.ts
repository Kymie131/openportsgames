import type { Port } from "@/lib/ports/schema";

export const shipOfHarkinianAndroid: Port = {
  schema: "port",
  id: "ship-of-harkinian-android",
  title: "Ship of Harkinian (Android)",
  game: "The Legend of Zelda: Ocarina of Time",
  developers: ["linkzenic"],
  publisher: "Nintendo",
  originalYear: 1998,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "9.3.1-ports.2", date: "2026-10-30" },
  sources: ["https://github.com/linkzenic/Shipwright-Android"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["ship-of-harkinian"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/linkzenic/Shipwright-Ports/releases/download/v9.3.1-ports.2/soh_release_v9.3.1-android.4.apk",
      size: "56.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20Ocarina%20of%20Time%20(USA).png",
      alt: "The Legend of Zelda: Ocarina of Time gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/57/The_Legend_of_Zelda_Ocarina_of_Time.jpg",
    alt: "The Legend of Zelda: Ocarina of Time (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: Ocarina of Time is a 1998 action-adventure game developed and published by Nintendo for the Nintendo 64. It was the first Legend of Zelda game with 3D graphics. It was released in Japan and North America in November 1998 and in PAL regions the following month.",
  summaryEs: "The Legend of Zelda: Ocarina of Time es un videojuego de acción-aventura de 1998 desarrollado por la filial Nintendo EAD y publicado por Nintendo para la consola Nintendo 64. Fue lanzado en Japón el 21 de noviembre de 1998, mientras que a Norteamérica llegó dos días después, el 23 de noviembre, y en Europa se estrenó el 11 de diciembre de ese mismo año. Para el caso de Sudamérica, fue presentado en Chile el 23 de noviembre de 1998 en un evento especial para periodistas.",
  notes: "Unofficial Android fork of Ship of Harkinian, the native port of The Legend of Zelda: Ocarina of Time (Nintendo 64, 1998). Latest release: v9.3.0-android.1.",
  notesEs: "Fork no oficial para Android de Ship of Harkinian, el port nativo de The Legend of Zelda: Ocarina of Time (Nintendo 64, 1998). Última release: v9.3.0-android.1.",
};
