// Datos de cada boliche para su página propia (/boliches/:slug).
// Contacto: el cliente pidió dirección, teléfono y redes de cada boliche (2/10/26).
// Todavía no los mandó: cuando lleguen, completarlos acá. Lo que quede vacío no se muestra.
const fotos = (carpeta, base, n = 5) =>
  Array.from({ length: n }, (_, i) => `/fotos/boliches/${carpeta}/${base}${i + 1}.jpg`);

const contactoVacio = {
  direccion: "",
  telefono: "",
  instagram: "",
  facebook: "",
  web: "",
};

export const boliches = [
  // ---- Bariloche at Night ----
  {
    slug: "cerebro",
    name: "Cerebro",
    region: "Bariloche at Night",
    regionPath: "/brcnight",
    ciudad: "San Carlos de Bariloche",
    logo: "/fotos/boliches/brc/logocerebro.jpg",
    photos: fotos("brc", "cerebro"),
    ...contactoVacio,
  },
  {
    slug: "grisu",
    name: "Grisu",
    region: "Bariloche at Night",
    regionPath: "/brcnight",
    ciudad: "San Carlos de Bariloche",
    logo: "/fotos/boliches/brc/grisulogo.jpg",
    photos: fotos("brc", "grisu"),
    ...contactoVacio,
  },
  {
    slug: "rocket",
    name: "Rocket",
    region: "Bariloche at Night",
    regionPath: "/brcnight",
    ciudad: "San Carlos de Bariloche",
    logo: "/fotos/boliches/brc/rocket.png",
    photos: fotos("brc", "rocket"),
    ...contactoVacio,
  },
  {
    slug: "genux",
    name: "Genux",
    region: "Bariloche at Night",
    regionPath: "/brcnight",
    ciudad: "San Carlos de Bariloche",
    logo: "/fotos/boliches/brc/logogenux.jpg",
    photos: fotos("brc", "genux"),
    ...contactoVacio,
  },
  {
    slug: "bypass",
    name: "ByPass",
    region: "Bariloche at Night",
    regionPath: "/brcnight",
    ciudad: "San Carlos de Bariloche",
    logo: "/fotos/boliches/brc/logobypass-2026.jpg",
    photos: fotos("brc", "bypass"),
    ...contactoVacio,
  },

  // ---- Villa Carlos Paz at Night ----
  {
    slug: "molino-rojo",
    name: "Molino Rojo",
    region: "Villa Carlos Paz at Night",
    regionPath: "/cbanight",
    ciudad: "Villa Carlos Paz",
    logo: "/fotos/boliches/cba/logomr.jpg",
    // + fotos que mandó el cliente el 16/10/26 (equipo, egresados, pista)
    photos: [...fotos("cba", "molinorojo"), ...fotos("cba", "molino-2026-", 14)],
    video: "/videos/molino.mp4",
    ...contactoVacio,
  },
  {
    slug: "keops",
    name: "Keops",
    region: "Villa Carlos Paz at Night",
    regionPath: "/cbanight",
    ciudad: "Villa Carlos Paz",
    logo: "/fotos/boliches/cba/logokeops.jpg",
    // + fotos que mandó el cliente el 16/10/26
    photos: [...fotos("cba", "keops"), ...fotos("cba", "keops-2026-", 17)],
    video: "/videos/keops.mp4",
    ...contactoVacio,
  },
  {
    slug: "khalama",
    name: "Khalama",
    region: "Villa Carlos Paz at Night",
    regionPath: "/cbanight",
    ciudad: "Villa Carlos Paz",
    logo: "/fotos/boliches/cba/logokhalama.jpg",
    photos: fotos("cba", "khalama"),
    video: "/videos/khalama.mp4",
    ...contactoVacio,
  },

  // ---- Villa Gesell ----
  {
    slug: "pueblo-limite",
    name: "Pueblo Límite",
    region: "Argentina at Night",
    regionPath: "/argentinanight",
    ciudad: "Villa Gesell",
    logo: "/fotos/boliches/bsas/logopl.jpg",
    photos: [
      "/fotos/boliches/bsas/boliche5.jpg",
      "/fotos/boliches/bsas/WhatsApp Image 2025-09-17 at 17.56.22.jpeg",
      "/fotos/boliches/bsas/WhatsApp Image 2025-09-24 at 18.49.40.jpeg",
    ],
    video: "/videos/pueblo.mp4",
    ...contactoVacio,
  },
];

export const slugDe = (name = "") =>
  boliches.find((b) => b.name.toLowerCase() === name.toLowerCase())?.slug ??
  name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const bolichePorSlug = (slug) => boliches.find((b) => b.slug === slug);

export const bolichesDeRegion = (region) =>
  boliches.filter((b) => b.region === region);
