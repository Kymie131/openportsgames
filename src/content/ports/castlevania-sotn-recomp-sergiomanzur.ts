import type { Port } from "@/lib/ports/schema";

export const castlevaniaSotnRecompSergiomanzur: Port = {
  schema: "port",
  id: "castlevania-sotn-recomp-sergiomanzur",
  title: "SymphonyRecomp (Symphony of the Night, sergiomanzur)",
  game: "Castlevania: Symphony of the Night",
  developers: ["sergiomanzur"],
  publisher: "Konami",
  originalYear: 1997,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","android"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/sergiomanzur/SymphonyRecomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["castlevania-sotn-decomp","castlevania-sotn-recomp-nocturne"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/sergiomanzur/SymphonyRecomp/releases/download/android-v0.11b/SymphonyRecomp-Android-Beta-0.11.apk",
      size: "56.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Castlevania%20-%20Symphony%20of%20the%20Night%20(USA).png",
      alt: "Castlevania: Symphony of the Night gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/c/cf/Castlevania_SOTN_PAL.jpg",
    alt: "Castlevania: Symphony of the Night (box art)",
    credit: "Wikipedia",
  },
  summary: "Castlevania: Symphony of the Night is a 1997 action role-playing game developed and published by Konami for the PlayStation and Sega Saturn. It is a direct sequel to Castlevania: Rondo of Blood, set five years after its events. It was directed and produced by Toru Hagihara, with Koji Igarashi acting as assistant director.",
  summaryEs: "Castlevania: Symphony of the Night, conocido en Japón como Akumajō Dracula X: Gekka no Yasōkyoku , es un videojuego de acción-aventura de gráficos 2D desarrollado y publicado por Konami en el año 1997. Es el XIII episodio de las series de Castlevania, siendo este el primero lanzado para las consolas PlayStation y Saturn. Por otro lado, hablamos de una secuela directa de su antecesor solo lanzado en Japón: Akumajou Dracula X: Chi no Rondo para la plataforma de NEC PC-Engine CD.",
  notes: "Recompilation project for Castlevania: Symphony of the Night (PS1, 1997) with Windows and Android builds. Bring your own disc. Latest release: android-v0.10.1b.",
  notesEs: "Proyecto de recompilación de Castlevania: Symphony of the Night (PS1, 1997) con builds de Windows y Android. Aporta tu propio disco. Última release: android-v0.10.1b.",
};
