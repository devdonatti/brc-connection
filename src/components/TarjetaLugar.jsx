import React from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import FotoEntera from "./FotoEntera";
import { direccionCompleta } from "../data/boliches";

// Tarjeta de un boliche o restaurante: foto entera, nombre y dirección (sin teléfono)
export default function TarjetaLugar({ lugar }) {
  return (
    <Link
      to={lugar.path}
      className="group overflow-hidden rounded-xl border-4 border-gray-400 bg-neutral-950 text-white transition hover:border-white"
    >
      <FotoEntera src={lugar.photos[0]} alt={lugar.name} className="aspect-[4/3]" />
      <div className="border-t-4 border-gray-400 p-4 group-hover:border-white">
        <h3 className="text-lg font-extrabold">{lugar.name}</h3>
        <p className="mt-1 flex gap-1.5 text-sm text-white/80">
          <MapPin size={16} className="mt-0.5 shrink-0" /> {direccionCompleta(lugar)}
        </p>
        <p className="mt-2 text-sm font-semibold">Ver {lugar.photos.length} fotos →</p>
      </div>
    </Link>
  );
}
