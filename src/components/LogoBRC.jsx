import React from "react";

// Logo "BRCconnection.com" completo. El alto se da con `className` (el círculo) y el
// texto acompaña en proporción, con una separación chica: ni pegado ni lejos (18/12/26).
export default function LogoBRC({ className = "h-14" }) {
  return (
    <span className={`inline-flex items-center gap-[2%] ${className}`}>
      <img src="/fotos/logoo.png" alt="BRC" className="h-full w-auto" />
      <img src="/fotos/connection-claro.png" alt="connection.com" className="h-[42%] w-auto" />
    </span>
  );
}
