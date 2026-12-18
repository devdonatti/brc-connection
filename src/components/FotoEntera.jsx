import React from "react";

// Muestra la foto completa, sin recortarla (pedido del cliente, 6/12/26).
// Lo que sobra del cuadro se rellena con la misma foto desenfocada.
export default function FotoEntera({ src, alt, className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl"
      />
      <img src={src} alt={alt} loading="lazy" className="relative h-full w-full object-contain" />
    </div>
  );
}
