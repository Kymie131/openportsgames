import type { Port } from "@/lib/ports/schema";

export const valkyrieProfileRecompEd1z19: Port = {
  schema: "port",
  id: "valkyrie-profile-recomp-ed1z19",
  title: "Valkyrie Profile Recompiled (Ed1z19)",
  game: "Valkyrie Profile",
  developers: ["Ed1z19"],
  publisher: "Enix",
  originalYear: 1999,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.1", date: "2026-09-04" },
  sources: ["https://github.com/Ed1z19/ValkyrieRecomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["valkyrie-profile-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Ed1z19/ValkyrieRecomp/releases/download/v1.0.1/ValkyrieRecomp-1.0.1-windows-x64.zip",
      size: "32.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Valkyrie%20Profile%20(USA).png",
      alt: "Valkyrie Profile gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Valkyrie%20Profile%20(Japan)%20(Rev%201).png",
    alt: "Valkyrie Profile (box art)",
    credit: "Box art",
  },
  summary: "Valkyrie Profile or Valkyrie is a series of role-playing video games created by Masaki Norimoto and Yoshiharu Gotanda, primarily developed by tri-Ace and published by Square Enix. The series is notable for featuring elements from Norse mythology.",
  summaryEs: "Valkyrie Profile es un videojuego de rol.",
  notes: "Native PC recompilation of Valkyrie Profile (PlayStation, 1999) powered by PSXRecomp. Bring your own disc. Latest release: v1.0.1.",
  notesEs: "Recompilación nativa para PC de Valkyrie Profile (PlayStation, 1999) con PSXRecomp. Aporta tu propio disco. Última release: v1.0.1.",
};
