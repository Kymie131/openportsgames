import type { Port } from "@/lib/ports/schema";

export const starshipAndroid: Port = {
  schema: "port",
  id: "starship-android",
  title: "Starship (Android)",
  game: "Star Fox 64",
  developers: ["izzy2lost"],
  publisher: "Nintendo",
  originalYear: 1997,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "2.0.0", date: "2026-08-04" },
  sources: ["https://github.com/izzy2lost/Starship"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/izzy2lost/Starship/releases/download/v2.0.0/starship-v2.0.0.apk",
      size: "23.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Star%20Fox%2064%20(USA).png",
      alt: "Star Fox 64 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/63/StarFox64_N64_Game_Box.jpg",
    alt: "Star Fox 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Star Fox 64, known as Lylat Wars in PAL regions, is a 1997 rail shooter game developed and published by Nintendo for the Nintendo 64. It is the second Star Fox game, following Star Fox (1993) for the Super Nintendo Entertainment System (SNES). It was the first Nintendo 64 game to support the Rumble Pak, which initially came bundled with retail copies.",
  summaryEs: "Star Fox 64 es un rail shooter de combates aéreos para la consola Nintendo 64. Es un reboot del juego Star Fox para Super Nintendo y es el único juego de la serie de Star Fox desarrollado para Nintendo 64. Apareció en 1997, formando parte del grupo de juegos que salieron junto al Nintendo 64. Se comercializó acompañado del accesorio \"Rumble Pak\", el cual hacía vibrar al mando, lo cual fue toda una novedad. El juego vendió 4 millones de copias desde su lanzamiento, convirtiéndolo en uno de los mejores juegos vendidos para la consola.",
  notes: "Star Fox 64 (Nintendo, 1997) for Android (source port). Latest release: v2.0.0. Needs your own copy of the game (Star Fox 64 (USA) (Rev 1).z64).",
  notesEs: "Star Fox 64 (Nintendo, 1997) para Android (port de código). Última release: v2.0.0. Necesita tu propia copia del juego.",
};
