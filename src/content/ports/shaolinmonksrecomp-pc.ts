import type { Port } from "@/lib/ports/schema";

export const shaolinmonksrecompPc: Port = {
  schema: "port",
  id: "shaolinmonksrecomp-pc",
  title: "Shaolin Monks Recomp",
  game: "Mortal Kombat: Shaolin Monks",
  developers: ["OAleex"],
  publisher: "Midway Games",
  originalYear: 2005,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-10-19" },
  sources: ["https://github.com/OAleex/ShaolinMonksRecomp"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-21",
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/OAleex/OpenShao/releases/download/v0.5.1/OpenShao-0.5.1-Windows-x64.zip",
      size: "10.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Mortal%20Kombat%20-%20Shaolin%20Monks%20(USA).png",
      alt: "Mortal Kombat: Shaolin Monks gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/29/PS2MKSM.JPG",
    alt: "Mortal Kombat: Shaolin Monks (box art)",
    credit: "Wikipedia",
  },
  summary: "Mortal Kombat: Shaolin Monks is a 2005 action-adventure game developed and published by Midway for the PlayStation 2 and Xbox. A spin-off of the Mortal Kombat franchise, it is a retelling of the events of Mortal Kombat II (1993). Players control the eponymous Shaolin monks Liu Kang and Kung Lao in either single player or cooperative play as they protect Earthrealm from the forces of Outworld.",
  summaryEs: "Mortal Kombat: Shaolin Monks es un videojuego beat 'em up de acción y aventuras desarrollado y publicado por Midway para la PlayStation 2 y Xbox en 2005. El tercer spin-off de la franquicia Mortal Kombat, es un recuento de los eventos del segundo juego, comenzando después del final del primero. El juego se centra en los epónimos monjes Shaolin: Liu Kang y Kung Lao, en sus aventuras por los reinos en un intento de detener los planes de Shang Tsung de dominar el reino de la Tierra.",
  notes: "Static recompilation of Mortal Kombat: Shaolin Monks (Xbox) for Windows. The original disc is required; the repository does not include game assets.",
  notesEs: "Recompilación estática de Mortal Kombat: Shaolin Monks (Xbox) para Windows. Requiere el disco original; el repositorio no incluye archivos del juego.",
};
