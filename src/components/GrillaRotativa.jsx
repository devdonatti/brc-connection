import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/**
 * Grilla de 6 tarjetas que van cambiando de a una (pedido del cliente, 17/10/25:
 * "3 cuadrículas de 6 imágenes cada una con imágenes que vayan cambiando").
 *
 * Cada tarjeta es 30 / 70 (pedido del 6/10/25):
 *  - 30%: logo de la empresa y su nombre.
 *  - 70%: la imagen, con arriba la leyenda ("BARILOCHE At Night", etc.)
 *    y medio logo BRC inclinado en una esquina.
 *
 * items: [{ id, nombre, logo?, estrellas?, img, etiqueta, link }]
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
      className="rounded bg-black p-3 md:p-4"
      onMouseEnter={() => (pausa.current = true)}
      onMouseLeave={() => (pausa.current = false)}
    >
      {titulo && (
        <div className="mb-3 flex items-center justify-between border-b border-white pb-2">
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
      className="group flex h-32 md:h-36 overflow-hidden rounded border border-white/60 bg-neutral-800 animate-fade-in-soft"
    >
      {/* 30%: logo + nombre */}
      <div className="flex w-[30%] shrink-0 flex-col items-center justify-center gap-1.5 bg-gradient-to-b from-neutral-700 to-neutral-900 p-2 text-center">
        {item.logo ? (
          <div className="aspect-square w-[70%] max-w-[64px] overflow-hidden rounded-full bg-white">
            <img src={item.logo} alt="" className="h-full w-full object-contain p-0.5" />
          </div>
        ) : (
          <div className="text-sm text-yellow-400 leading-none">{"★".repeat(item.estrellas || 0)}</div>
        )}
        <span className="line-clamp-2 text-[11px] md:text-xs font-bold leading-tight text-white">
          {item.nombre}
        </span>
      </div>

      {/* 70%: imagen + leyenda + medio BRC */}
      <div className="relative w-[70%] overflow-hidden">
        <img
          src={item.img}
          alt={item.nombre}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/85 to-transparent px-2 pt-1 pb-4">
          <span className="text-[11px] md:text-xs font-extrabold tracking-wide text-white drop-shadow">
            {item.etiqueta}
          </span>
        </div>
        <img
          src="/fotos/logoo.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 -right-5 h-14 w-14 -rotate-[25deg] opacity-90 drop-shadow-lg"
        />
      </div>
    </Link>
  );
}
