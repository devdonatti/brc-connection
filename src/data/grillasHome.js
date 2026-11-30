// Contenido de las 3 grillas rotativas de la Home.
import { boliches } from "./boliches";
import hoteles from "./hoteles.json";

// "Bariloche at Night" -> "BARILOCHE At Night" (formato que pidió el cliente)
const leyenda = (texto) =>
  texto.replace(/^(.*?) at Night$/i, (_, lugar) => `${lugar.toUpperCase()} At Night`);

// Intercala los elementos de varias listas para que no salgan seguidos del mismo lugar
const intercalar = (listas) => {
  const out = [];
  const max = Math.max(...listas.map((l) => l.length));
  for (let i = 0; i < max; i++) listas.forEach((l) => l[i] && out.push(l[i]));
  return out;
};

export const grillaBoliches = intercalar(
  boliches.map((b) =>
    b.photos.map((img, i) => ({
      id: `${b.slug}-${i}`,
      nombre: b.name,
      logo: b.logo,
      img,
      etiqueta: b.region === "Argentina at Night" ? "ARGENTINA At Night" : leyenda(b.region),
      link: `/boliches/${b.slug}`,
    }))
  )
);

export const grillaHoteles = intercalar(
  hoteles.provincias.map((p) =>
    [...p.hoteles]
      .sort((a, b) => b.stars - a.stars)
      .map((h) => ({
        id: h.id,
        nombre: h.name,
        estrellas: h.stars,
        img: h.img,
        etiqueta: `HOSPEDAJE · ${p.nombre.toUpperCase()}`,
        link: "/hospedajes",
      }))
  )
);

const resto = (nombre, logo, carpeta, base, desde, hasta) =>
  Array.from({ length: hasta - desde + 1 }, (_, i) => ({
    id: `${base}-${desde + i}`,
    nombre,
    logo,
    img: `/fotos/restos/${carpeta}/${base}${desde + i}.jpg`,
    etiqueta: "RESTAURANT & RESTO",
    link: "/restos",
  }));

export const grillaRestos = intercalar([
  resto("Rock&Feller's", "/fotos/restos/roquefeller/logorf.jpg", "roquefeller", "rockf", 1, 9),
  resto("Club Fellini Bar", "/fotos/restos/fellini/fellini1.jpg", "fellini", "fellini", 2, 8),
  resto("Paso Sport", "/fotos/restos/sport/sport1.jpg", "sport", "sport", 2, 11),
]);
