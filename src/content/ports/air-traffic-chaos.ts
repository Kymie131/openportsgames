import type { Port } from "@/lib/ports/schema";

export const AirTrafficChaos: Port = {
  schema: "port",
  id: "air-traffic-chaos",
  title: "Air Traffic Chaos",
  game: "Air Traffic Chaos",
  developers: ["sasja-san"],
  publisher: "Unknown",
  originalYear: 2007,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/sasja-san/atc"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Air%20Traffic%20Chaos%20(USA).png",
      alt: "Air Traffic Chaos gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/59/AirTrafficChaos.jpg",
    alt: "Air Traffic Chaos (box art)",
    credit: "Wikipedia",
  },
  summary: "Air Traffic Chaos is an air traffic controller simulation video game developed by Sonic Powered and published by Majesco for the Nintendo DS handheld video game console. It had previously been released in Japan under the name Boku wa Kōkū Kanseikan , and it was released later in the PAL region under the title Air Traffic Controller by DS. A video game demo was made available before its release for the Wii's Nintendo Channel.",
  summaryEs: "Air Traffic Chaos es un videojuego de simulación de tráfico aéreo desarrollado por Sonic Powered y publicado por Majesco Entertainment para el Nintendo DS. Anteriormente fue lanzado en Japón con el nombre Boku wa Kōkū Kanseikan , y fue lanzado más tarde en la región europea (PAL) bajo el nombre Air Traffic Controller by DS. Un demo estuvo disponible antes de su lanzamiento a través del Canal de Nintendo de Wii.",
  notes: "Air Traffic Chaos for Nintendo DS. Decompilation and modification project.",
  notesEs: "Proyecto de decompilación y modificación de Air Traffic Chaos para Nintendo DS.",
};
