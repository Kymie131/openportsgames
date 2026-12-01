import type { Port } from "@/lib/ports/schema";

export const gtaLibertyCityStoriesPsVita: Port = {
  schema: "port",
  id: "gta-liberty-city-stories-ps-vita",
  title: "GTA: Liberty City Stories (PS Vita)",
  game: "Grand Theft Auto: Liberty City Stories",
  developers: ["fauxrougee"],
  publisher: "Rockstar Games",
  originalYear: 2005,
  portType: "source-port",
  genre: "open-world",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["psvita"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/fauxrougee/GTALCS-psvita-port"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation Portable"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Snaps/Grand%20Theft%20Auto%20-%20Liberty%20City%20Stories%20(USA)%20(En%2CFr%2CDe%2CEs%2CIt)%20(v1.05).png",
      alt: "Grand Theft Auto: Liberty City Stories gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%20Portable/Named_Boxarts/Grand%20Theft%20Auto%20-%20Liberty%20City%20Stories%20(USA)%20(En%2CFr%2CDe%2CEs%2CIt)%20(v1.05).png",
    alt: "Grand Theft Auto: Liberty City Stories (box art)",
    credit: "Box art",
  },
  summary: "Grand Theft Auto: Liberty City Stories is a 2005 action-adventure game developed in a collaboration between Rockstar Leeds and Rockstar North, and published by Rockstar Games. The ninth installment in the Grand Theft Auto series, it was initially released as a PlayStation Portable exclusive in October 2005. A port for the PlayStation 2 was later released in June 2006. At the time of release, the recommended retail price of the PS2 port was around half the price of the PSP version, because the PS2 version does not feature the custom soundtrack ripping capability of the PSP version.",
  summaryEs: "Grand Theft Auto: Liberty City Stories es el decimoprimer juego de la serie Grand Theft Auto, desarrollado por Rockstar North en colaboración con Rockstar Leeds y distribuido por Rockstar Games. El juego se creó principalmente para el sistema PlayStation Portable (PSP), PlayStation 2 (PS2) lanzada en 2006. Por las grandes ventas del mismo también se lanzó para dispositivos iOS, Android y Fire OS el 17 de diciembre de 2015, 11 de febrero de 2016 y 11 de marzo de 2016, respectivamente.",
  notes: "Grand Theft Auto: Liberty City Stories (Rockstar Games, 2005) running on PlayStation Vita through source port. Latest release: v01.19. You need your own copy of the game.",
  notesEs: "Grand Theft Auto: Liberty City Stories (Rockstar Games, 2005) en PlayStation Vita mediante port de código. Última release: v01.19. Necesitas tu propia copia del juego.",
};
