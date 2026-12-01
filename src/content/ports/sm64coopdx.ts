import type { Port } from "@/lib/ports/schema";

export const sm64coopdx: Port = {
  schema: "port",
  id: "sm64coopdx",
  title: "sm64coopdx (Super Mario 64 online)",
  game: "Super Mario 64",
  developers: ["coop-deluxe"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos"],
  status: "stable",
  release: { version: "1.5.1", date: "2026-06-01" },
  sources: ["https://github.com/coop-deluxe/sm64coopdx"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["sm64ex","sm64plus"],
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/coop-deluxe/sm64coopdx/releases/download/v1.5.1/sm64coopdx_Linux.zip",
      size: "52.8 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/coop-deluxe/sm64coopdx/releases/download/v1.5.1/sm64coopdx_macOS_ARM.zip",
      size: "43.2 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/coop-deluxe/sm64coopdx/releases/download/v1.5.1/sm64coopdx_macOS_Intel.zip",
      size: "42.4 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/coop-deluxe/sm64coopdx/releases/download/v1.5.1/sm64coopdx_Windows.zip",
      size: "39.9 MB",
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
  notes: "Online multiplayer for the Super Mario 64 PC port that synchronises every entity and level for several players at once, with an extended Lua API for mods. Official continuation of the earlier sm64ex-coop project; release v1.5.1 ships Windows, Linux, macOS and SteamOS builds.",
  notesEs: "Multijugador online para el port de PC de Super Mario 64 que sincroniza todas las entidades y niveles para varios jugadores a la vez, con una API Lua ampliada para mods. Continuación oficial del anterior proyecto sm64ex-coop; la release v1.5.1 publica builds para Windows, Linux, macOS y SteamOS.",
};
