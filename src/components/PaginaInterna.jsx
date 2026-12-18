import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Layout/Logo";
import Header from "./Layout/Header";
import Footer from "./Layout/Footer";

// Marco común de las páginas internas: logo, menú y pie
export default function PaginaInterna({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <div className="mx-auto w-full max-w-[1132px] px-4">
        <Link to="/">
          <Logo />
        </Link>
        <Header />
        <header className="border-x-4 border-gray-400 bg-neutral-950 px-4 py-8 text-center">
          <h1 className="text-3xl font-extrabold md:text-5xl">{title}</h1>
          {subtitle && <p className="mt-2 text-white/80">{subtitle}</p>}
        </header>
        <main className="space-y-10 border-4 border-gray-400 bg-neutral-950 p-4 md:p-8">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
