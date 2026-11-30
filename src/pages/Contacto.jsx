import React from "react";
import Proximamente from "./Proximamente";
import { WHATSAPP_URL } from "../data/secciones";

export default function Contacto() {
  return (
    <Proximamente title="Contacto">
      <p className="mt-4 text-white/70">
        ¿Querés figurar en BRCconnection.com o tenés alguna consulta?
        Escribinos.
      </p>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-6 px-6 py-3 rounded bg-green-600 hover:bg-green-500 font-semibold transition"
      >
        Escribinos por WhatsApp
      </a>
    </Proximamente>
  );
}
