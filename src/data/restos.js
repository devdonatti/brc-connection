// Restaurantes. Direcciones y fotos: las mandó el cliente el 4/12/26.
import { galeria } from "./boliches";

const resto = (slug, name, carpeta, cantidad, logo, direccion, extra = {}) => ({
  slug,
  name,
  region: "Restaurant & Resto",
  regionPath: "/restos",
  path: `/restos/${slug}`,
  direccion,
  ciudad: "Rosario",
  provincia: "Santa Fe",
  logo,
  photos: galeria(carpeta, cantidad),
  instagram: "",
  facebook: "",
  web: "",
  ...extra,
});

export const restos = [
  resto("club-fellini-bar", "Club Fellini Bar", "fellini", 13, "/fotos/restos/fellini/fellini1.jpg", "Av. Carlos Pellegrini 1308"),
  resto("paso-sport", "Paso Sport", "sport", 15, "/fotos/restos/sport/sport1.jpg", "Av. Carlos Pellegrini 1501"),
  resto("rock-and-fellers", "Rock & Feller's", "rockf", 26, "/fotos/restos/roquefeller/logorf.jpg", "Junín 501", {
    iframe:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2275025599601256%2F&width=267&show_text=false",
  }),
];

export const restoPorSlug = (slug) => restos.find((r) => r.slug === slug);
