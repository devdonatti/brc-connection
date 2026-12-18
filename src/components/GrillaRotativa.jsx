import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import FotoEntera from "./FotoEntera";

/**
 * Grilla de 6 tarjetas que van cambiando de a una (pedido del cliente, 17/10/25:
 * "3 cuadrículas de 6 imágenes cada una con imágenes que vayan cambiando").
 *
 * Cada tarjeta es 30 / 70 (pedido del 6/10/25):
 *  - 30%: logo de la empresa y su nombre.
 *  - 70%: la leyenda ("BARILOCHE At Night", etc.), la foto entera sin nada encima
 *    (8/12/26) y abajo la dirección.
 *
 * items: [{ id, nombre, logo?, estrellas?, img, etiqueta, direccion, link }]
 */
export default function GrillaRotativa({ titulo, link, items = [], intervalo = 3500, desfase = 0 }) {
  const cantidad = Math.min(6, items.length);
  const [slots, setSlots] = useState(() => items.slice(0, cantidad));
  const siguiente = useRef(cantidad);
  const turno = useRef(0);
  const pausa = useRef(false);

  useEffect(() => {
    if (items.length <= cantidad) return;
    let timer;
    const arranque = setTimeout(() => {
      timer = setInterval(() => {
        if (pausa.current) return;
        const slot = turno.current % cantidad;
        const nuevo = items[siguiente.current % items.length];
        siguiente.current += 1;
        turno.current += 1;
        setSlots((s) => s.map((it, i) => (i === slot ? nuevo : it)));
      }, intervalo);
    }, desfase);
    return () => {
      clearTimeout(arranque);
      clearInterval(timer);
    };
  }, [items, cantidad, intervalo, desfase]);

  if (!cantidad) return null;

  return (
    <section
      className="mb-4 rounded border-4 border-gray-400 bg-black p-3 md:p-4"
      onMouseEnter={() => (pausa.current = true)}
      onMouseLeave={() => (pausa.current = false)}
    >
      {titulo && (
        <div className="mb-3 flex items-center justify-between border-b-4 border-gray-400 pb-2">
          <h2 className="text-lg md:text-xl font-extrabold tracking-wide text-white">{titulo}</h2>
          {link && (
            <Link to={link} className="text-xs md:text-sm text-white/70 hover:text-white">
              Ver todo →
            </Link>
          )}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {slots.map((item, i) => (
          <Tarjeta key={`${i}-${item.id}`} item={item} />
        ))}
      </div>
    </section>
  );
}

function Tarjeta({ item }) {
  return (
    <Link
      to={item.link}
      className="group flex h-52 overflow-hidden rounded border-4 border-gray-400 bg-black text-white transition hover:border-white animate-fade-in-soft"
    >
      {/* 30%: logo + nombre */}
      <div className="flex w-[30%] shrink-0 flex-col items-center justify-center gap-2 border-r-4 border-gray-400 p-1.5 text-center group-hover:border-white">
        {item.logo ? (
          <img src={item.logo} alt="" className="h-14 w-full object-contain" />
        ) : (
          <div className="text-sm leading-none text-yellow-400">{"★".repeat(item.estrellas || 0)}</div>
        )}
        <span className="line-clamp-3 text-[11px] font-bold leading-tight">{item.nombre}</span>
        <img src="/fotos/logoo.png" alt="" aria-hidden="true" className="h-auto w-full max-w-[68px]" />
      </div>

      {/* 70%: leyenda + foto entera + dirección */}
      <div className="flex w-[70%] flex-col">
        <div className="truncate px-2 py-1 text-[10px] font-extrabold">{item.etiqueta}</div>
        <FotoEntera src={item.img} alt={item.nombre} className="min-h-0 flex-1" />
        {item.direccion && (
          <div className="line-clamp-2 px-2 py-1 text-[11px] leading-tight text-white/90">{item.direccion}</div>
        )}
      </div>
    </Link>
  );
}
