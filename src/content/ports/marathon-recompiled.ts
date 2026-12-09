import type { Port } from "@/lib/ports/schema";

export const marathonRecompiled: Port = {
  schema: "port",
  id: "marathon-recompiled",
  title: "Marathon Recompiled",
  game: "Sonic The Hedgehog (2006)",
  developers: ["Player124413"],
  publisher: "Sega",
  originalYear: 2006,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/Player124413/MarathonRecomp_android-test-edition"],
  license: { spdx: "GPL-3.0" },
  verified: false,

  sourceDead: true,
  sourceVerified: true,
  originalSystems: ["Unknown"],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/d1/Sonic_the_Hedgehog_Next-Gen_Box_Art.JPG",
    alt: "Sonic The Hedgehog (2006) (box art)",
    credit: "Wikipedia",
  },
  summary: "Sonic the Hedgehog is a video game series and media franchise created by the Japanese developers Yuji Naka, Naoto Ohshima, and Hirokazu Yasuhara for Sega. The franchise follows Sonic, an anthropomorphic blue hedgehog with supersonic speed, who battles the mad scientist Doctor Eggman and his robot army. The main Sonic the Hedgehog games are platformers mostly developed by Sonic Team; other games, developed by various studios, include spin-offs in the racing, fighting, party, and sports genres. The franchise also incorporates printed media, animations, films, and merchandise.",
  summaryEs: "El término null, nulo o nil es a menudo utilizado en la computación para hacer referencia a la nada. Su significado y uso varía según el lenguaje de programación.",
  notes: "Sonic The Hedgehog (2006) (Sega, 2006) for Android (static recompilation). Latest release: Third. Needs your own copy of the game (Sonic 2006 ISO).",
  notesEs: "Sonic The Hedgehog (2006) (Sega, 2006) para Android (recompilación estática). Última release: Third. Necesita tu propia copia del juego.",
};
