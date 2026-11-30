import React from "react";

export default function Logo() {
  return (
    // Pedido del cliente: "BRCconnection.com" junto, más abajo (cerca del portal) y un poco más chico.
    <div className="w-full h-32 md:h-36 bg-black relative flex items-end">
      <div className="w-full max-w-[1200px] mx-auto flex items-end justify-between px-2 pb-2 md:px-4">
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
