import type { Port } from "@/lib/ports/schema";

export const sm64plus: Port = {
  schema: "port",
  id: "sm64plus",
  title: "SM64Plus",
  game: "Super Mario 64",
  developers: ["MorsGames"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/MorsGames/sm64plus"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["sm64ex","sm64coopdx"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/MorsGames/sm64plus/releases/download/LauncherMirror/SM64Plus.zip",
      size: "6.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Super%20Mario%2064%20(USA).png",
      alt: "Super Mario 64 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e9/Super_Mario_64.png",
    alt: "Super Mario 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Mario 64 is a 1996 platform game developed and published by Nintendo for the Nintendo 64. It is the first Super Mario game to feature 3D graphics, combining traditional Super Mario gameplay, visual style, and characters in a large open world. In the game, Bowser invades Princess Peach's castle, kidnaps her, and hides the castle's Power Stars in different worlds inside magical paintings. As Mario, the player traverses levels and collects Power Stars to unlock areas of the castle, reach Bowser and rescue Peach.",
  summaryEs: "Super Mario 64 es un videojuego de plataformas desarrollado y publicado por Nintendo para la Nintendo 64. Es la primera entrega de Super Mario en mostrar gráficos 3D, que combina la mecánica tradicional de la franquicia, su estilo visual y sus personajes en un amplio mundo abierto. En la historia, Bowser invade el castillo de la Princesa Peach, la secuestra y esconde las Estrellas de Poder en diferentes mundos situados dentro de cuadros mágicos. En el papel de Mario, el jugador recorre los niveles y recoge las estrellas para desbloquear zonas, llegar hasta Bowser y rescatar a Peach.",
  notes: "Fork of the Super Mario 64 PC port focused on quality of life and customisation: more responsive controls, an improved camera, an extended moveset, extra modes and 60 FPS interpolation. The launcher is distributed from MFGG and Linux builds from the project's Discord.",
  notesEs: "Fork del port de PC de Super Mario 64 centrado en calidad de vida y personalización: controles más ágiles, cámara mejorada, moveset ampliado, modos extra e interpolación a 60 FPS. El launcher se distribuye desde MFGG y las builds de Linux desde el Discord del proyecto.",
};
