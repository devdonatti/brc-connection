import React from "react";
import PaginaInterna from "./PaginaInterna";
import TarjetaLugar from "./TarjetaLugar";
import { restos } from "../data/restos";

export default function Restos() {
  return (
    <PaginaInterna title="Restaurant & Resto" subtitle="Dónde comer en Rosario">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {restos.map((r) => (
          <TarjetaLugar key={r.slug} lugar={r} />
        ))}
      </div>
    </PaginaInterna>
  );
}
