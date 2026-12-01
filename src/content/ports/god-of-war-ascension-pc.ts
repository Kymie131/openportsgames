import type { Port } from "@/lib/ports/schema";

export const godOfWarAscensionPc: Port = {
  schema: "port",
  id: "god-of-war-ascension-pc",
  title: "God of War: Ascension (PC)",
  game: "God of War: Ascension",
  developers: ["arnaldolima1"],
  publisher: "SCE Santa Monica Studio",
  originalYear: 2013,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/arnaldolima1/gow-ascension-pc"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 3"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_3/master/Named_Snaps/God%20of%20War%20-%20Ascension%20(USA)%20(En%2CFr%2CEs%2CPt).png",
      alt: "God of War: Ascension gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/ba/God_of_War_Ascension.jpg",
    alt: "God of War: Ascension (box art)",
    credit: "Wikipedia",
  },
  summary: "God of War: Ascension is a 2013 action-adventure game developed by Santa Monica Studio and published by Sony Computer Entertainment for the PlayStation 3. Released in March 2013, it is the seventh installment in the God of War series and the second chronologically. Loosely based on Greek mythology, it is set in ancient Greece with vengeance as its central motif. The player controls the protagonist, Kratos, the former servant of the God of War Ares, who tricked Kratos into killing his own wife and daughter. In response to this tragedy, Kratos renounced Ares, breaking his blood oath to the god.",
  summaryEs: "God of War: Ascension es un videojuego de acción-aventura hack and slash desarrollado por Santa Monica Studio y publicado por Sony Computer Entertainment para la PlayStation 3. Lanzado en marzo de 2013, es la séptima entrega de la serie God of War, la primera cronológicamente y una precuela de toda la serie. Basado libremente en la mitología griega, está ambientado en la antigua Grecia con la venganza como motivo central. El jugador controla al protagonista, Kratos, el ex sirviente del dios de la guerra Ares, que engañó a Kratos para que matara a su esposa e hija.",
  notes: "God of War: Ascension (PS3, BCES-01741) experimental static recompilation for Windows via ps3recomp. There is no formal release yet; builds are rolling. Bring your own European copy of the game; no game data is included.",
  notesEs: "God of War: Ascension (PS3, BCES-01741) recompilación estática experimental para Windows mediante ps3recomp. Aún no hay release formal; las builds son rolling. Aporta tu propia copia europea del juego; no incluye datos del juego.",
  features: [
    "Experimental Windows build via ps3recomp.",
    "No formal release yet; rolling builds.",
    "Requires the European BCES-01741 copy.",
  ],
  featuresEs: [
    "Build experimental para Windows mediante ps3recomp.",
    "Aún sin release formal; builds rolling.",
    "Necesita la copia europea BCES-01741.",
  ],
};
