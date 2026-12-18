import React from "react";
import PaginaInterna from "../components/PaginaInterna";
import TubosBoliches from "../components/TubosBoliches";
import TarjetaLugar from "../components/TarjetaLugar";
import { bloquesNoche } from "../data/boliches";

/**
 * Páginas "at Night".
 * - Con `region`: solo los boliches de esa región (Bariloche o Villa Carlos Paz).
 * - Sin `region`: Argentina at Night, con los tres bloques.
 */
export default function Noche({ region, children }) {
  const bloques = region ? bloquesNoche.filter((b) => b.region === region) : bloquesNoche;

  return (
    <PaginaInterna title={region ?? "Argentina at Night"} subtitle="Boliches, fotos y noches de todo el país">
      {bloques.map(({ region: nombre, clubs }) => (
        <section key={nombre} className="space-y-6">
          <TubosBoliches title={nombre} clubs={clubs} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clubs
              .filter((c) => c.photos.length)
              .map((c) => (
                <TarjetaLugar key={c.slug} lugar={c} />
              ))}
          </div>
        </section>
      ))}
      {children}
    </PaginaInterna>
  );
}
