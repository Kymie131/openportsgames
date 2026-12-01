import type { Port } from "@/lib/ports/schema";

export const WarioWorld: Port = {
  schema: "port",
  id: "wario-world",
  title: "Wario World",
  game: "Wario World",
  developers: ["sabishii-bit"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/sabishii-bit/wwdcmp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Wario%20World%20(USA).png",
      alt: "Wario World gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20GameCube/Named_Boxarts/Wario%20World%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Wario World (box art)",
    credit: "Box art",
  },
  summary: "Wario World is a 2003 platform game developed by Treasure and published by Nintendo for the GameCube. The player controls Wario as he attempts to regain his treasure and castle from the evil sentient gem, Black Jewel. The gameplay sees Wario progressing through a series of 3D linear levels in a bid to find collectibles and defeat enemies in order to progress.",
  summaryEs: "Wario World es un juego de plataformas desarrollado por Treasure Co. Ltd y distribuido por Nintendo para la consola Nintendo GameCube. Fue publicado en Europa el 20 de junio de 2003, en Norteamérica el 23 de junio de 2003, en Australia el 10 de junio de 2003, y en Japón el 27 de mayo de 2004. Representa la primera aparición protagónica de Wario en una videoconsola de sobremesa. La historia del juego se centra en Wario y su aventura para recuperar su tesoro y su castillo de manos de Black Jewel, una joya malvada.",
  notes: "A decompilation project for Wario World on the Gamecube. Primarily educational.",
  notesEs: "Proyecto de decompilación de Wario World para GameCube, principalmente educativo.",
};
