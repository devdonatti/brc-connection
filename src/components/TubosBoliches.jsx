import React, { useState } from "react";

/**
 * "Tubos" de boliches (pedido del cliente, 30/9/26 al 4/10/26):
 * - Los logos van uno al lado del otro dentro de una estructura cromada / plateada.
 * - En reposo están grises, "sin vida".
 * - Al pasar el cursor (o tocar en el celular) el tubo se prende en verde,
 *   se ilumina la línea que lo conecta con el cartel y aparece "ONLINE".
 * - Al hacer clic se va al boliche (onSelect).
 * - El tubo del centro es negro.
 *
 * props:
 *  - title: texto del cartel de arriba (ej. "Bariloche at Night")
 *  - clubs: [{ name, logo }]
 *  - onSelect(club): qué pasa al hacer clic
 */
export default function TubosBoliches({ title, clubs = [], onSelect }) {
  const [activo, setActivo] = useState(null);
  const centro = Math.floor(clubs.length / 2);

  return (
    <section className="mb-10" aria-label={`Boliches de ${title}`}>
      {/* Marco cromado */}
      <div className="rounded-2xl p-[3px] bg-gradient-to-b from-gray-100 via-gray-500 to-gray-300 shadow-[0_0_25px_rgba(0,0,0,0.6)]">
        <div className="rounded-2xl bg-black px-3 pt-4 pb-6 md:px-8">
          {/* Cartel superior */}
          <div className="mx-auto w-fit rounded-full p-[2px] bg-gradient-to-r from-gray-400 via-gray-100 to-gray-400">
            <div className="rounded-full bg-neutral-900 px-6 py-1.5 text-center text-sm md:text-base font-bold tracking-wide text-white">
              {title}
            </div>
          </div>

          {/* Barra de conexión horizontal */}
          <div
            className="relative h-6"
            style={{
              marginLeft: `${50 / Math.max(clubs.length, 1)}%`,
              marginRight: `${50 / Math.max(clubs.length, 1)}%`,
            }}
          >
            <div className="absolute left-0 right-0 bottom-0 h-[3px] rounded bg-gray-700" />
            <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-[3px] bg-gray-700" />
          </div>

          <div
            className="grid gap-2 md:gap-5"
            style={{ gridTemplateColumns: `repeat(${clubs.length}, minmax(0, 1fr))` }}
          >
            {clubs.map((club, i) => {
              const on = activo === club.name;
              const esCentro = i === centro;
              return (
                <div key={club.name} className="flex flex-col items-center">
                  {/* Línea que conecta el cartel con el tubo: solo se prende si está online */}
                  <div
                    className={`h-6 w-[3px] transition-colors duration-300 ${
                      on ? "bg-green-400 shadow-[0_0_8px_#4ade80]" : "bg-gray-700"
                    }`}
                  />

                  <button
                    type="button"
                    onMouseEnter={() => setActivo(club.name)}
                    onMouseLeave={() => setActivo(null)}
                    onFocus={() => setActivo(club.name)}
                    onBlur={() => setActivo(null)}
                    onClick={() => onSelect?.(club)}
                    aria-label={`Ver ${club.name}`}
                    className="group w-full max-w-[150px] cursor-pointer focus:outline-none"
                  >
                    {/* Tubo: borde metálico */}
                    <div
                      className={`rounded-full p-[3px] transition-all duration-300 ${
                        on
                          ? "bg-gradient-to-b from-green-200 via-green-500 to-green-300 shadow-[0_0_22px_rgba(74,222,128,0.75)]"
                          : "bg-gradient-to-b from-gray-200 via-gray-500 to-gray-300"
                      }`}
                    >
                      <div
                        className={`relative flex h-36 md:h-56 flex-col items-center justify-between rounded-full py-4 md:py-6 overflow-hidden ${
                          esCentro ? "bg-black" : "bg-gradient-to-b from-neutral-700 via-neutral-800 to-neutral-700"
                        }`}
                      >
                        {/* Brillo vertical del tubo */}
                        <div className="pointer-events-none absolute inset-y-0 left-[18%] w-[14%] bg-white/10 blur-[2px] rounded-full" />

                        {/* Indicador online */}
                        <span
                          className={`relative z-10 h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                            on ? "bg-green-400 shadow-[0_0_10px_#4ade80]" : "bg-gray-600"
                          }`}
                        />

                        {/* Logo */}
                        <div className="relative z-10 flex aspect-square w-[72%] items-center justify-center rounded-full bg-white overflow-hidden">
                          <img
                            src={club.logo}
                            alt={club.name}
                            className={`h-full w-full object-contain p-1 transition-all duration-300 ${
                              on ? "grayscale-0 opacity-100 scale-105" : "grayscale opacity-40"
                            }`}
                          />
                        </div>

                        {/* Texto ONLINE */}
                        <span
                          className={`relative z-10 text-[10px] md:text-xs font-extrabold tracking-[0.2em] transition-all duration-300 ${
                            on ? "text-green-400 opacity-100" : "text-gray-500 opacity-0"
                          }`}
                        >
                          ONLINE
                        </span>
                      </div>
                    </div>
                  </button>

                  <span
                    className={`mt-2 text-center text-[11px] md:text-sm font-semibold transition-colors duration-300 ${
                      on ? "text-green-400" : "text-gray-400"
                    }`}
                  >
                    {club.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
