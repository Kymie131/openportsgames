import type { Port } from "@/lib/ports/schema";

export const rechan: Port = {
  schema: "port",
  id: "rechan",
  title: "ReChan",
  game: "Jackie Chan: Stuntmaster",
  developers: ["deivid22srk"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2000,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/deivid22srk/ReChan-Android"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/deivid22srk/ReChan-Android/releases/download/build-44/ReChan-44-release-arm64.apk",
      size: "10.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/deivid22srk/ReChan-Android/HEAD/res/screenshots/hub.png",
      alt: "Jackie Chan: Stuntmaster port screenshot",
      credit: "deivid22srk/ReChan-Android",
    },
    {
      src: "https://raw.githubusercontent.com/deivid22srk/ReChan-Android/HEAD/res/screenshots/level.png",
      alt: "Jackie Chan: Stuntmaster port screenshot",
      credit: "deivid22srk/ReChan-Android",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e6/JackieChanStuntmaster.jpg",
    alt: "Jackie Chan: Stuntmaster (box art)",
    credit: "Wikipedia",
  },
  summary: "Jackie Chan Stuntmaster is a 2000 beat 'em up platform video game developed by Radical Entertainment for the PlayStation. Midway Games released it in North America while Sony Computer Entertainment released it in Europe.",
  summaryEs: "Jackie Chan Stuntmaster es un juego de peleas beat em'up para PlayStation basado en el actor y artista marcial Jackie Chan.",
  notes: "Jackie Chan: Stuntmaster (Sony Computer Entertainment, 2000) for Android (source port). Latest release: build-44. Needs your own copy of the game.",
  notesEs: "Jackie Chan: Stuntmaster (Sony Computer Entertainment, 2000) para Android (port de código). Última release: build-44. Necesita tu propia copia del juego.",
};
