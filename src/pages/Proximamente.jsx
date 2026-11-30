import React from "react";
import { Link } from "react-router-dom";
import Logo from "../components/Layout/Logo";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";

// Página genérica para secciones que todavía no tienen contenido.
export default function Proximamente({ title, children }) {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <div className="w-full flex justify-center px-4">
        <div className="w-full max-w-[1100px] mx-auto">
          <Link to="/">
            <Logo />
          </Link>
          <Header />
        </div>
      </div>

      <main className="flex-1 w-full flex justify-center px-4">
        <section className="w-full max-w-[1100px] border-x border-b border-white/20 bg-neutral-900 px-6 py-16 text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {title}
          </h1>
          {children ?? (
            <p className="mt-4 text-white/70">
              Estamos preparando esta sección. Muy pronto vas a encontrar acá
              toda la información.
            </p>
          )}
          <Link
            to="/"
            className="inline-block mt-8 px-5 py-2 rounded border border-white/40 hover:bg-white/10 transition"
          >
            Volver al inicio
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
