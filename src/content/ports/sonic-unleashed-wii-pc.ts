import type { Port } from "@/lib/ports/schema";

export const sonicUnleashedWiiPc: Port = {
  schema: "port",
  id: "sonic-unleashed-wii-pc",
  title: "Sonic Unleashed (Wii) PC",
  game: "Sonic Unleashed",
  developers: ["K-r0zen"],
  publisher: "Sonic Team",
  originalYear: 2008,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/K-r0zen/Unwiished-Recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Sonic%20Unleashed%20(USA)%20(En%2CJa%2CFr%2CDe%2CEs%2CIt).png",
      alt: "Sonic Unleashed gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a0/Sonic_unleashed_boxart.jpg",
    alt: "Sonic Unleashed (box art)",
    credit: "Wikipedia",
  },
  summary: "Sonic Unleashed is a 2008 platform game developed by Sonic Team and published by Sega. An installment in the Sonic the Hedgehog series, it follows Sonic as he attempts to restore the world after his nemesis Doctor Eggman shatters it with a powerful laser to unleash an ancient evil known as Dark Gaia, while struggling with his new \"Werehog\" form, a werewolf-like affliction.",
  summaryEs: "Sonic Unleashed conocido como Sonic World Adventure en Japón, es un videojuego de plataformas beat 'em up desarrollado por Sonic Team y publicado por Sega. Una entrega de la serie Sonic the Hedgehog, sigue a Sonic en su intento de restaurar el mundo después de que su némesis, el Doctor Eggman, lo destrozara con un potente láser para desatar a Dark Gaia, un antiguo mal que periódicamente transforma a Sonic en un hombre lobo.",
  notes: "Sonic Unleashed (Sonic Team, 2008) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Sonic Unleashed (Sonic Team, 2008) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
