import type { Port } from "@/lib/ports/schema";

export const gtaIiiPsp: Port = {
  schema: "port",
  id: "gta-iii-psp",
  title: "Grand Theft Auto III (PSP)",
  game: "Grand Theft Auto III",
  developers: ["st1x51"],
  publisher: "Rockstar Games",
  originalYear: 2001,
  portType: "source-port",
  genre: "open-world",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["psp"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/st1x51/re3psp_files"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  warning:
    "This port's repository distributes original GTA III assets (textures and scripts), not only the port. Its legal situation differs from the rest of the catalog and it may be removed.",
  warningEs:
    "El repositorio de este port distribuye assets originales de GTA III (texturas y scripts), no solo el port. Su situaci\u00f3n legal difiere del resto del cat\u00e1logo y puede ser retirado.",
  originalSystems: ["PlayStation 2"],
  related: ["re3-android-evolved","gtasa-psp","re-lcs"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Grand%20Theft%20Auto%20III%20(USA).png",
      alt: "Grand Theft Auto III gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/be/GTA3boxcover.jpg",
    alt: "Grand Theft Auto III (box art)",
    credit: "Wikipedia",
  },
  summary: "Grand Theft Auto III is a 2001 action-adventure game developed by DMA Design and published by Rockstar Games. It is the first 3D game in the Grand Theft Auto series. Set in Liberty City, loosely based on New York City, the game follows Claude, a silent protagonist who becomes entangled in a world of crime, drugs, gang warfare, and corruption while pursuing revenge against his ex-girlfriend. The game is played from a third-person perspective and its world is navigated on foot or by vehicle. Its open world design lets the player freely roam Liberty City, which consists of three islands.",
  summaryEs: "Grand Theft Auto III es un videojuego de acci├│n y aventura de mundo abierto de disparos en tercera persona de 2001 desarrollado por DMA Design y publicado por Rockstar Games. Es la tercera entrada principal de la serie Grand Theft Auto, despu├⌐s de Grand Theft Auto 2 de 1999, y la quinta instalaci├│n en general.",
  notes: "Grand Theft Auto III running natively on the PSP through the re3 reverse-engineered codebase. This repository collects the PSP files and conversion instructions; you need your own copy of GTA III, including its audio folder.",
  notesEs: "Grand Theft Auto III funcionando de forma nativa en la PSP mediante el c├│digo reversado de re3. Este repositorio re├║ne los archivos para PSP y las instrucciones de conversi├│n; necesitas tu propia copia de GTA III, incluida su carpeta de audio.",
};
