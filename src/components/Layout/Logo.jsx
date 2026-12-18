import React from "react";

export default function Logo() {
  return (
    // Pedido del cliente: "BRCconnection.com" junto, más abajo (cerca del portal) y un poco más chico.
    // La franja de abajo lo separa del portal (3/12/26).
    <div className="relative mb-3 flex h-32 w-full items-end border-b-[6px] border-gray-400 bg-black md:h-36">
      <div className="w-full max-w-[1200px] mx-auto flex items-end justify-between px-2 pb-4 md:px-4">
        {/* Logo */}
        <div className="flex justify-center md:justify-start items-center mx-auto md:mx-2">
          <img
            className="h-14 w-auto md:h-16"
            src="/fotos/logoo.png"
            alt="BRC"
          />
          <img
            className="h-8 w-auto -ml-2 md:h-12 md:-ml-3"
            src="/fotos/conectt.png"
            alt="connection.com"
          />
        </div>

        {/* Selector de idioma desktop */}
        <div className="hidden md:flex text-white text-sm gap-2">
          <button className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600 transition">
            EN
          </button>
          <button className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600 transition">
            ES
          </button>
        </div>
      </div>

      {/* Selector de idioma mobile */}
      <div className="absolute top-4 right-2 flex md:hidden gap-2 text-white text-sm">
        <button className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600 transition">
          EN
        </button>
        <button className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600 transition">
          ES
        </button>
      </div>
    </div>
  );
}
