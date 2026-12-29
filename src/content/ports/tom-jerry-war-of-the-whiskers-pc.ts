import type { Port } from "@/lib/ports/schema";

export const tomJerryWarOfTheWhiskersPc: Port = {
  schema: "port",
  id: "tom-jerry-war-of-the-whiskers-pc",
  title: "Tom & Jerry: War of the Whiskers",
  game: "Tom & Jerry: War of the Whiskers",
  developers: ["shihabal3amri"],
  publisher: "NewKidCo",
  originalYear: 2002,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "2.2.0", date: "2026-09-02" },
  sources: ["https://github.com/shihabal3amri/tom-jerry-war-of-the-whiskers-pc"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  summary: "Tom & Jerry: War of the Whiskers is a 2002 fighting game developed by VIS Entertainment and published by NewKidCo.",
  summaryEs: "Tom & Jerry: War of the Whiskers es un juego de lucha de 2002 desarrollado por VIS Entertainment y publicado por NewKidCo.",  downloads: [
    {
      label: "Windows",
      url: "https://github.com/shihabal3amri/tom-jerry-war-of-the-whiskers-pc/releases/download/v2.2.0/tj_setup.exe",
      size: "26.6 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Boxarts/Tom%20and%20Jerry%20in%20War%20of%20the%20Whiskers%20(USA).png",
    alt: "Tom & Jerry: War of the Whiskers (box art)",
    credit: "libretro",
  },
  notes: "Tom & Jerry: War of the Whiskers (NewKidCo, 2002) running on Windows through static recompilation. Latest release: v2.2.0. You need your own copy of the game.",
  notesEs: "Tom & Jerry: War of the Whiskers (NewKidCo, 2002) en Windows mediante recompilación estática. Última release: v2.2.0. Necesitas tu propia copia del juego.",
};
