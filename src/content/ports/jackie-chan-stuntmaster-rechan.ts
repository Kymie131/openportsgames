import type { Port } from "@/lib/ports/schema";

export const jackieChanStuntmasterRechan: Port = {
  schema: "port",
  id: "jackie-chan-stuntmaster-rechan",
  title: "ReChan (Jackie Chan Stuntmaster)",
  game: "Jackie Chan Stuntmaster",
  developers: ["SilverwireGames"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2000,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.1", date: "2026-07-19" },
  sources: ["https://github.com/SilverwireGames/ReChan"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["jackie-chan-stuntmaster-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/SilverwireGames/ReChan/releases/download/v1.0.1/rechan-win64.zip",
      size: "7.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/SilverwireGames/ReChan/HEAD/res/screenshots/hub.png",
      alt: "Jackie Chan Stuntmaster port screenshot",
      credit: "SilverwireGames/ReChan",
    },
    {
      src: "https://raw.githubusercontent.com/SilverwireGames/ReChan/HEAD/res/screenshots/level.png",
      alt: "Jackie Chan Stuntmaster port screenshot",
      credit: "SilverwireGames/ReChan",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e6/JackieChanStuntmaster.jpg",
    alt: "Jackie Chan Stuntmaster (box art)",
    credit: "Wikipedia",
  },
  summary: "Jackie Chan Stuntmaster is a 2000 beat 'em up platform video game developed by Radical Entertainment for the PlayStation. Midway Games released it in North America while Sony Computer Entertainment released it in Europe.",
  summaryEs: "Jackie Chan Stuntmaster es un juego de peleas beat em'up para PlayStation basado en el actor y artista marcial Jackie Chan.",
  notes: "ReChan: reimplementation of Jackie Chan Stuntmaster (PlayStation, 2000). Bring your own disc. Latest release: v1.0.1.",
  notesEs: "ReChan: reimplementación de Jackie Chan Stuntmaster (PlayStation, 2000). Aporta tu propio disco. Última release: v1.0.1.",
};
