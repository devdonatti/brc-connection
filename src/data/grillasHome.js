// Contenido de las 3 grillas rotativas de la Home.
import { boliches, direccionCompleta } from "./boliches";
import { restos } from "./restos";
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

const tarjetas = (lugares) =>
  intercalar(
    lugares.map((l) =>
      l.photos.map((img, i) => ({
        id: `${l.slug}-${i}`,
        nombre: l.name,
        logo: l.logo,
        img,
        etiqueta: leyenda(l.region),
        direccion: direccionCompleta(l),
        link: l.path,
      }))
    )
  );

export const grillaBoliches = tarjetas(boliches);
export const grillaRestos = tarjetas(restos);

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
        direccion: [h.direccion, h.localidad].filter(Boolean).join(", "),
        link: "/hospedajes",
      }))
  )
);
