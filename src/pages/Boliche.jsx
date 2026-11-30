import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Facebook,
  Globe,
  Instagram,
  MapPin,
  Phone,
  Play,
  X,
} from "lucide-react";
import Logo from "../components/Layout/Logo";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import TubosBoliches from "../components/TubosBoliches";
import Proximamente from "./Proximamente";
import { bolichePorSlug, bolichesDeRegion } from "../data/boliches";

/**
 * Página propia de cada boliche (pedido del cliente, 30/3/26 y 2/10/26):
 * logo, dirección, teléfono, redes, fotos agrandadas cubriendo el espacio
 * y video con el símbolo de play seguido del nombre del boliche.
 */
export default function Boliche() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const boliche = bolichePorSlug(slug);
  const [foto, setFoto] = useState(null); // índice de la foto abierta en grande

  useEffect(() => {
    window.scrollTo(0, 0);
    setFoto(null);
  }, [slug]);

  useEffect(() => {
    if (foto === null || !boliche) return;
    const total = boliche.photos.length;
    const onKey = (e) => {
      if (e.key === "Escape") setFoto(null);
      if (e.key === "ArrowRight") setFoto((f) => (f + 1) % total);
      if (e.key === "ArrowLeft") setFoto((f) => (f - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [foto, boliche]);

  if (!boliche) return <Proximamente title="Boliche no encontrado" />;

  const { name, region, regionPath, ciudad, logo, photos, video } = boliche;
  const otros = bolichesDeRegion(region);
  const redes = [
    boliche.instagram && { href: boliche.instagram, label: "Instagram", icon: <Instagram size={16} /> },
    boliche.facebook && { href: boliche.facebook, label: "Facebook", icon: <Facebook size={16} /> },
    boliche.web && { href: boliche.web, label: "Sitio web", icon: <Globe size={16} /> },
  ].filter(Boolean);
  const tieneContacto = boliche.direccion || boliche.telefono || redes.length > 0;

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
        <div className="w-full max-w-[1100px] border-x border-b border-white/70 bg-neutral-950">
          {/* Portada: primera foto a todo el ancho */}
          <section className="relative h-64 md:h-[420px] overflow-hidden">
            <img
              src={photos[0]}
              alt={name}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end gap-4 p-4 md:p-8">
              <div className="h-20 w-20 md:h-32 md:w-32 shrink-0 rounded-full p-[3px] bg-gradient-to-b from-gray-100 via-gray-500 to-gray-300">
                <div className="h-full w-full rounded-full bg-white overflow-hidden">
                  <img src={logo} alt={`Logo ${name}`} className="h-full w-full object-contain p-1" />
                </div>
              </div>
              <div className="min-w-0">
                <Link
                  to={regionPath}
                  className="text-xs md:text-sm font-semibold uppercase tracking-widest text-white/70 hover:text-white"
                >
                  {region}
                </Link>
                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
                  {name}
                </h1>
                <div className="mt-1 flex items-center gap-2 text-sm text-white/80">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
                  <span className="font-bold tracking-[0.2em] text-green-400 text-xs">ONLINE</span>
                  <span className="text-white/60">· {ciudad}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Contacto */}
          <section className="grid gap-3 border-y border-white/70 p-4 md:grid-cols-[1fr_auto] md:items-center md:px-8">
            {tieneContacto ? (
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
                {boliche.direccion && (
                  <span className="flex items-center gap-2">
                    <MapPin size={16} /> {boliche.direccion}, {ciudad}
                  </span>
                )}
                {boliche.telefono && (
                  <a href={`tel:${boliche.telefono}`} className="flex items-center gap-2 hover:text-white">
                    <Phone size={16} /> {boliche.telefono}
                  </a>
                )}
                {redes.map(({ href, label, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-white"
                  >
                    {icon} {label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="flex items-center gap-2 text-sm text-white/70">
                <MapPin size={16} /> {ciudad}
              </p>
            )}
            <Link
              to="/contacto"
              className="justify-self-start md:justify-self-end rounded border border-white/60 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
            >
              Consultar por {name}
            </Link>
          </section>

          {/* Video con play + nombre */}
          {video && <VideoBoliche src={video} name={name} poster={photos[1] ?? photos[0]} />}

          {/* Galería: fotos agrandadas cubriendo el espacio */}
          <section className="p-4 md:p-8">
            <h2 className="mb-4 text-xl md:text-2xl font-bold">Fotos</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] md:auto-rows-[200px] gap-2">
              {photos.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setFoto(i)}
                  className={`group relative overflow-hidden rounded cursor-pointer ${
                    i === 0 ? "col-span-2 row-span-2" : ""
                  }`}
                  aria-label={`Ver foto ${i + 1} de ${name}`}
                >
                  <img
                    src={src}
                    alt={`${name} foto ${i + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </section>

          {/* Otros boliches de la misma región */}
          {otros.length > 1 && (
            <section className="px-4 pb-4 md:px-8">
              <TubosBoliches
                title={region}
                clubs={otros}
                onSelect={(c) => navigate(`/boliches/${c.slug}`)}
              />
            </section>
          )}
        </div>
      </main>

      <Footer />

      {/* Foto en grande */}
      {foto !== null && (
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setFoto(null)}
          role="dialog"
          aria-label={`Fotos de ${name}`}
        >
          <button
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 hover:bg-white/20"
            onClick={() => setFoto(null)}
            aria-label="Cerrar"
          >
            <X />
          </button>
          <button
            className="absolute left-2 md:left-6 rounded-full bg-white/10 p-2 hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setFoto((f) => (f - 1 + photos.length) % photos.length);
            }}
            aria-label="Foto anterior"
          >
            <ChevronLeft />
          </button>
          <img
            src={photos[foto]}
            alt={`${name} foto ${foto + 1}`}
            className="max-h-[85vh] max-w-full rounded object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-2 md:right-6 rounded-full bg-white/10 p-2 hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setFoto((f) => (f + 1) % photos.length);
            }}
            aria-label="Foto siguiente"
          >
            <ChevronRight />
          </button>
          <div className="absolute bottom-4 text-sm text-white/70">
            {foto + 1} / {photos.length}
          </div>
        </div>
      )}
    </div>
  );
}

function VideoBoliche({ src, name, poster }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  return (
    <section className="p-4 md:px-8 md:pt-8 md:pb-0">
      <div className="relative overflow-hidden rounded bg-black aspect-video">
        <video
          ref={ref}
          src={src}
          poster={poster}
          controls={playing}
          playsInline
          className="h-full w-full object-cover"
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              ref.current?.play();
            }}
            className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 hover:bg-black/30 transition cursor-pointer"
            aria-label={`Reproducir video de ${name}`}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-lg">
              <Play size={30} fill="white" className="ml-1" />
            </span>
            <span className="text-2xl md:text-4xl font-extrabold drop-shadow-lg">{name}</span>
          </button>
        )}
      </div>
    </section>
  );
}
