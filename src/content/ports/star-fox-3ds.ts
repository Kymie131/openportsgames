import type { Port } from "@/lib/ports/schema";

export const starFox3ds: Port = {
  schema: "port",
  id: "star-fox-3ds",
  title: "Star Fox (3DS)",
  game: "Star Fox",
  developers: ["EstebanPdN"],
  publisher: "Nintendo",
  originalYear: 1993,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["3ds"],
  status: "beta",
  release: { version: "1.1", date: "2026-10-19" },
  sources: ["https://github.com/EstebanPdN/starwing-3ds"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/EstebanPdN/starwing-3ds/releases/download/v1.1/Starwing-3DS-Homebrew.zip",
      size: "2.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Snaps/Star%20Fox%20(USA).png",
      alt: "Star Fox gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Super%20Nintendo%20Entertainment%20System/Named_Boxarts/Star%20Fox%20(Japan)%20(Rev%201).png",
    alt: "Star Fox (box art)",
    credit: "Box art",
  },
  summary: "Star Fox, known as Starwing in PAL regions, is a 1993 rail shooter game developed by Nintendo EAD and Argonaut Software, and published by Nintendo for the Super Nintendo Entertainment System (SNES). The first entry in the Star Fox series, the story follows pilot Fox McCloud and his elite squadron of mercenaries known as the Star Fox team defending their homeworld of Corneria against the invading forces of the malevolent mad scientist Andross.",
  summaryEs: "Star Fox es un videojuego que se lanzó en 1993 para Super Nintendo e inició la saga del mismo nombre. El juego fue publicado como Starwing en Europa. Se caracteriza por ser unos de los mejores del género de disparos en naves espaciales, mostraba gráficos en tres dimensiones gracias a un chip especial llamado Super FX incluido en el cartucho de juego, llegando a vender 4 millones de copias en todo el mundo. Fue programado por el equipo inglés Argonaut Software para Nintendo.",
  notes: "Star Fox (Nintendo, 1993) running on Nintendo 3DS through source port. Latest release: v1.0. You need your own copy of the game.",
  notesEs: "Star Fox (Nintendo, 1993) en Nintendo 3DS mediante port de código. Última release: v1.0. Necesitas tu propia copia del juego.",
};
