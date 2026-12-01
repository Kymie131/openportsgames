import type { Port } from "@/lib/ports/schema";

export const ShinMegamiTenseiPersona4: Port = {
  schema: "port",
  id: "shin-megami-tensei-persona-4",
  title: "Shin Megami Tensei: Persona 4",  game: "Persona 4",
  developers: ["Raikaru"],  publisher: "Atlus",  originalYear: 2008,
  portType: "decompilation",  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Raikaru/Persona4-Decompilation"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Persona%204%20(Europe).png",
      alt: "Persona 4 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Shin%20Megami%20Tensei%20-%20Persona%204%20(Korea).png",
    alt: "Shin Megami Tensei: Persona 4 (box art)",
    credit: "Box art",
  },  summary: "Persona 4 is a 2008 role-playing game developed and published by Atlus for the PlayStation 2. A group of students investigates a series of murders in the town of Inaba using TV-world dungeons and Persona summoning.",  summaryEs: "Persona 4 es un juego de rol de 2008 desarrollado y publicado por Atlus para PlayStation 2. Un grupo de estudiantes investiga una serie de asesinatos en el pueblo de Inaba usando mazmorras del mundo de la televisión e invocando Personas.",  notes: "Matching decompilation of Shin Megami Tensei: Persona 4 for PlayStation 2.",
  notesEs: "Decompilación que coincide de Shin Megami Tensei: Persona 4 para PlayStation 2.",
};
