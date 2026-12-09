import type { Port } from "@/lib/ports/schema";

export const tetrisMdMegaDrive: Port = {
  schema: "port",
  id: "tetris-md-mega-drive",
  title: "Tetris MD (Mega Drive)",
  game: "Tetris",
  developers: ["NeroJin"],
  publisher: "Alexey Pajitnov",
  originalYear: 2021,
  portType: "source-port",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  category: "homebrew",
  platforms: ["genesis"],
  status: "beta",
  release: { version: "1.0", date: "2019-11-04" },
  sources: ["https://github.com/NeroJin/TetrisMD"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy"],
  downloads: [
    {
      label: "Genesis",
      url: "https://github.com/NeroJin/TetrisMD/releases/download/v1.0/TetrisMD_V1.0.zip",
      size: "139 KB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/NeroJin/TetrisMD/HEAD/screenshot/ss1.png",
      alt: "Tetris port screenshot",
      credit: "NeroJin/TetrisMD",
    },
    {
      src: "https://raw.githubusercontent.com/NeroJin/TetrisMD/HEAD/screenshot/ss2.png",
      alt: "Tetris port screenshot",
      credit: "NeroJin/TetrisMD",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Tetris%20(Japan)%20(En).png",
    alt: "Tetris (box art)",
    credit: "Box art",
  },
  summary: "Tetris is a puzzle video game created by Alexey Pajitnov, a Soviet software engineer, in the mid-1980s. In Tetris, falling pieces consisting of four connected blocks, known as tetrominoes, must be sorted into a pile. Once a horizontal line of the playfield is filled with blocks, the line disappears, granting points and preventing the pile from reaching the top. The objective is to score as much points as possible before the game ends when the blocks do reach the top. This gameplay has been used in approximately 220 versions across at least 70 platforms.",
  summaryEs: "Tetris es un videojuego de lógica soviético originalmente diseñado y programado por Alekséi Pázhitnov. Se publicó el 6 de junio de 1984, mientras trabajaba para la Academia de Ciencias de la Unión Soviética en Moscú, RSFS de Rusia. Su nombre deriva del prefijo numérico griego tetra- (cuatro), ya que todas las piezas del juego, conocidas como tetrominós, contienen cuatro segmentos y, del tenis, el deporte favorito de Pázhitnov.",
  notes: "Tetris (Alexey Pajitnov, 2021) running on genesis through source port. Latest release: v1.0. You need your own copy of the game.",
  notesEs: "Tetris (Alexey Pajitnov, 2021) en genesis mediante port de código. Última release: v1.0. Necesitas tu propia copia del juego.",
};
