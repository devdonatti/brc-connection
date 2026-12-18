// Datos de cada boliche para su página propia (/boliches/:slug).
// Direcciones: las mandó el cliente el 3/12/26. Pidió NO mostrar teléfono (4/12/26).
// Fotos: están en /public/fotos/galeria/<slug>/01.jpg, 02.jpg... La 01 es la portada.
// Para sumar fotos: copiarlas con el número que sigue y subir la cantidad acá.
export const galeria = (carpeta, cantidad) =>
  Array.from(
    { length: cantidad },
    (_, i) => `/fotos/galeria/${carpeta}/${String(i + 1).padStart(2, "0")}.jpg`
  );

const BRC = "Bariloche at Night";
const VCP = "Villa Carlos Paz at Night";
const ARG = "Argentina at Night";

const rutas = { [BRC]: "/brcnight", [VCP]: "/cbanight", [ARG]: "/argentinanight" };

const boliche = (slug, name, region, direccion, ciudad, provincia, cantidad, extra = {}) => ({
  slug,
  name,
  region,
  regionPath: rutas[region],
  path: `/boliches/${slug}`,
  direccion,
  ciudad,
  provincia,
  logo: `/fotos/logos-boliches/${slug}.png`,
  photos: galeria(slug, cantidad),
  instagram: "",
  facebook: "",
  web: "",
  ...extra,
});

// Boliches que el cliente nombró pero de los que todavía no mandó logo ni fotos
const proximo = (slug, name, ciudad, provincia) =>
  boliche(slug, name, ARG, "", ciudad, provincia, 0, { logo: "", proximamente: true });

const bariloche = ["San Carlos de Bariloche", "Río Negro"];
const carlosPaz = ["Villa Carlos Paz", "Córdoba"];

export const boliches = [
  boliche("cerebro", "Cerebro", BRC, "Juan Manuel de Rosas 406", ...bariloche, 18),
  boliche("grisu", "Grisu", BRC, "Juan Manuel de Rosas 574", ...bariloche, 16),
  boliche("rocket", "Rocket", BRC, "Juan Manuel de Rosas 424", ...bariloche, 20),
  boliche("genux", "Genux", BRC, "Juan Manuel de Rosas 412", ...bariloche, 21),
  boliche("bypass", "ByPass", BRC, "Rolando 155", ...bariloche, 16),

  boliche("molino-rojo", "Molino Rojo", VCP, "9 de Julio 623", ...carlosPaz, 32, {
    video: "/videos/molino.mp4",
  }),
  boliche("keops", "Keops", VCP, "Roque Sáenz Peña, Centro", ...carlosPaz, 31, {
    video: "/videos/keops.mp4",
  }),
  boliche("khalama", "Khalama", VCP, "Av. Estrada 113", ...carlosPaz, 12, {
    video: "/videos/khalama.mp4",
  }),

  // Todo lo que no es Bariloche ni Villa Carlos Paz es "Argentina at Night" (3/12/26)
  boliche("pueblo-limite", "Pueblo Límite", ARG, "Av. Buenos Aires 2600", "Villa Gesell", "Buenos Aires", 45, {
    video: "/videos/pueblo.mp4",
  }),
  proximo("lobbo", "Lobbo", "Carcarañá", "Santa Fe"),
  proximo("eden-afrika", "Eden Afrika", "Carcarañá", "Santa Fe"),
  proximo("tijuana-jones", "Tijuana Jones", "Carcarañá", "Santa Fe"),
];

export const bolichePorSlug = (slug) => boliches.find((b) => b.slug === slug);

export const bolichesDeRegion = (region) => boliches.filter((b) => b.region === region);

// Los tres bloques de la Home, en el orden que pidió el cliente el 7/12/26
export const bloquesNoche = [VCP, BRC, ARG].map((region) => ({
  region,
  path: rutas[region],
  clubs: bolichesDeRegion(region),
}));

// "Calle 123, Ciudad, Provincia"
export const direccionCompleta = (l) =>
  [l.direccion, l.ciudad, l.provincia].filter(Boolean).join(", ");
