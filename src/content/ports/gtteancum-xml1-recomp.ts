import type { Port } from "@/lib/ports/schema";

export const gtteancumXml1Recomp: Port = {
  schema: "port",
  id: "gtteancum-xml1-recomp",
  title: "X-Men Legends",
  game: "X-Men Legends",
  developers: ["GTTeancum"],
  publisher: "Activision",
  originalYear: 2004,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.9.2", date: "2026-10-22" },
  sources: ["https://github.com/GTTeancum/XML1-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/GTTeancum/XML1-recomp/releases/download/1.0.1/XML1-recomp-1.0.1-win64.zip",
      size: "42.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/GTTeancum/XML1-recomp/HEAD/docs/images/gameplay.png",
      alt: "X-Men Legends port screenshot",
      credit: "GTTeancum/XML1-recomp",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Boxarts/X-Men%20Legends%20(USA).png",
    alt: "X-Men Legends (box art)",
    credit: "Box art",
  },
  summary: "X-Men Legends is an action role-playing video game developed by Raven Software and published by Activision. It was released on the GameCube, PlayStation 2 and Xbox consoles in 2004. Barking Lizards Technologies developed the N-Gage port of the game, which was released in early 2005. Players can play as one of fifteen X-Men characters, with the ability to switch between four computer- or human-controlled characters at any time.",
  summaryEs: "X-Men Legends es un videojuego de rol de acción desarrollado por Raven Software y publicado por Activision. Fue lanzado en las consolas GameCube, PlayStation 2 y Xbox en 2004. Barking Lizards Technologies desarrolló el puerto N-Gage del juego, que fue lanzado a principios de 2005. Los jugadores pueden jugar como uno de los quince personajes de X-Men de Marvel Comics, con la habilidad para cambiar entre cuatro personajes controlados por computadora o humanos en cualquier momento.",
  notes: "X-Men Legends: static recompilation by GTTeancum for Windows. Bring your own copy of the game.",
  notesEs: "X-Men Legends: recompilación estática de GTTeancum para Windows. Aporta tu propia copia del juego.",
};
