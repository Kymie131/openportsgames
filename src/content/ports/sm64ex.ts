import type { Port } from "@/lib/ports/schema";

export const sm64ex: Port = {
  schema: "port",
  id: "sm64ex",
  title: "sm64ex",
  game: "Super Mario 64",
  developers: ["Nintendo EAD"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  platforms: ["windows", "linux", "macos"],
  status: "stable",
  release: { version: null, date: null },
  sources: ["https://github.com/sm64pc/sm64ex"],
  license: {
    spdx: "NOASSERTION",
    note: "no SPDX license file in the repository",
  },
  verified: false,
  summary: "Super Mario 64 is a 1996 platform game developed and published by Nintendo for the Nintendo 64. It is the first Super Mario game to feature 3D graphics, combining traditional Super Mario gameplay, visual style, and characters in a large open world. In the game, Bowser invades Princess Peach's castle, kidnaps her, and hides the castle's Power Stars in different worlds inside magical paintings. As Mario, the player traverses levels and collects Power Stars to unlock areas of the castle, reach Bowser and rescue Peach.",
  summaryEs: "Super Mario 64 es un videojuego de plataformas desarrollado y publicado por Nintendo para la Nintendo 64. Es la primera entrega de Super Mario en mostrar gráficos 3D, que combina la mecánica tradicional de la franquicia, su estilo visual y sus personajes en un amplio mundo abierto. En la historia, Bowser invade el castillo de la Princesa Peach, la secuestra y esconde las Estrellas de Poder en diferentes mundos situados dentro de cuadros mágicos. En el papel de Mario, el jugador recorre los niveles y recoge las estrellas para desbloquear zonas, llegar hasta Bowser y rescatar a Peach.",
  notes:
    "Native PC port from the Super Mario 64 decompilation. No numbered releases; builds track the repository. Requires a legally obtained North American Super Mario 64 ROM.",
  notesEs:
    "Port nativo para PC a partir de la decompilación de Super Mario 64. Sin releases numeradas; las builds siguen el repositorio. Requiere una ROM norteamericana de Super Mario 64 obtenida legalmente.",
  installGuide: {
    steps: [
      "Own a physical or digital copy of Super Mario 64; the build needs the original North American (U) ROM.",
      "Dump the ROM from your cartridge with a tool you are legally entitled to use.",
      "Rename the dump to baserom.us.z64 and place it in the project folder, or grab the prebuilt binaries from the project releases.",
      "Build with make (the tools are bundled) or launch the prebuilt executable directly.",
    ],
    stepsEs: [
      "Ten una copia física o digital de Super Mario 64; la compilación necesita la ROM americana (U) original.",
      "Vuelca la ROM desde tu cartucho con una herramienta que tengas permiso legal de usar.",
      "Renombra el volcado a baserom.us.z64 y colócalo en la carpeta del proyecto, o descarga los binarios precompilados de las publicaciones del proyecto.",
      "Compila con make (las herramientas van incluidas) o ejecuta directamente el binario precompilado.",
    ],
  },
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
  originalSystems: ["Nintendo 64"],
};
