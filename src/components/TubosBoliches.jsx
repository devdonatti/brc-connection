import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * "Tubos" de boliches (ajustes del cliente, 3/12 al 7/12/26):
 * - Logo entero, en color y sin círculo, sobre fondo negro.
 * - Marco cromado en blancos y grises (sin el "plástico gris" de adentro).
 * - Al pasar el cursor el tubo se prende en verde y dice ONLINE.
 * - Al hacer clic se va a la página del boliche.
 *
 * clubs: [{ name, logo, path, proximamente? }]
 */
export default function TubosBoliches({ title, clubs = [] }) {
  const [activo, setActivo] = useState(null);
  const navigate = useNavigate();

  return (
    <section aria-label={title}>
      <div className="rounded-2xl bg-gradient-to-b from-white via-gray-500 to-gray-200 p-[6px]">
        <div className="rounded-xl bg-black px-3 pb-5 pt-4 md:px-5">
          <div className="mx-auto w-fit rounded-full bg-gradient-to-r from-gray-400 via-white to-gray-400 p-[3px]">
            <h2 className="rounded-full bg-black px-5 py-1.5 text-center text-sm font-extrabold uppercase tracking-wide text-white md:text-base">
              {title}
            </h2>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {clubs.map((club) => {
              const on = activo === club.slug;
              return (
                <button
                  key={club.slug}
                  type="button"
                  onMouseEnter={() => setActivo(club.slug)}
                  onMouseLeave={() => setActivo(null)}
                  onFocus={() => setActivo(club.slug)}
                  onBlur={() => setActivo(null)}
                  onClick={() => navigate(club.path)}
                  aria-label={`Ver ${club.name}`}
                  className="min-w-[88px] max-w-[190px] flex-1 cursor-pointer focus:outline-none"
                >
                  <div
                    className={`rounded-[28px] p-[5px] transition-all duration-300 ${
                      on
                        ? "bg-gradient-to-b from-green-200 via-green-500 to-green-300 shadow-[0_0_22px_rgba(74,222,128,0.75)]"
                        : "bg-gradient-to-b from-white via-gray-500 to-gray-200"
                    }`}
                  >
                    <div className="flex h-32 flex-col items-center justify-between rounded-[23px] bg-black px-2 py-3 md:h-36">
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                          on ? "bg-green-400 shadow-[0_0_10px_#4ade80]" : "bg-gray-600"
                        }`}
                      />
                      {club.logo ? (
                        <img
                          src={club.logo}
                          alt={club.name}
                          className={`h-16 w-full object-contain transition-transform duration-300 md:h-20 ${
                            on ? "scale-105" : ""
                          }`}
                        />
                      ) : (
                        <span className="text-base font-extrabold uppercase leading-tight text-white">
                          {club.name}
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-extrabold transition-opacity duration-300 ${
                          on ? "opacity-100" : "opacity-0"
                        } ${
                          club.proximamente
                            ? "text-gray-300"
                            : "tracking-[0.2em] text-green-400 md:text-xs"
                        }`}
                      >
                        {club.proximamente ? "PRÓXIMAMENTE" : "ONLINE"}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`mt-2 block text-center text-xs font-semibold transition-colors duration-300 ${
                      on ? "text-green-400" : "text-white"
                    }`}
                  >
                    {club.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
