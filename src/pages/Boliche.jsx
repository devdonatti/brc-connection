import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Facebook,
  Globe,
  Instagram,
  MapPin,
  Play,
  X,
} from "lucide-react";
import Logo from "../components/Layout/Logo";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import TubosBoliches from "../components/TubosBoliches";
import Proximamente from "./Proximamente";
import FotoEntera from "../components/FotoEntera";
import TarjetaLugar from "../components/TarjetaLugar";
import { bolichePorSlug, bolichesDeRegion, direccionCompleta } from "../data/boliches";
import { useMusic } from "../context/MusicContext";
import { restoPorSlug, restos } from "../data/restos";

const FOTOS_POR_TANDA = 12;

/**
 * Página propia de cada boliche (/boliches/:slug) y restaurante (/restos/:slug):
 * logo, dirección (sin teléfono, pedido del 4/12/26), video y fotos enteras.
 */
export default function Boliche({ tipo = "boliche" }) {
  const { slug } = useParams();
  const esResto = tipo === "resto";
  const boliche = esResto ? restoPorSlug(slug) : bolichePorSlug(slug);
  const [cuantas, setCuantas] = useState(FOTOS_POR_TANDA);
  const [foto, setFoto] = useState(null); // índice de la foto abierta en grande

  useEffect(() => {
    window.scrollTo(0, 0);
    setFoto(null);
    setCuantas(FOTOS_POR_TANDA);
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

  if (!boliche) return <Proximamente title="Página no encontrada" />;
  if (!boliche.photos.length) return <Proximamente title={boliche.name} />;

  const { name, region, regionPath, logo, photos, video, iframe } = boliche;
  const otros = esResto ? restos.filter((r) => r.slug !== slug) : bolichesDeRegion(region);
  const redes = [
    boliche.instagram && { href: boliche.instagram, label: "Instagram", icon: <Instagram size={16} /> },
    boliche.facebook && { href: boliche.facebook, label: "Facebook", icon: <Facebook size={16} /> },
    boliche.web && { href: boliche.web, label: "Sitio web", icon: <Globe size={16} /> },
  ].filter(Boolean);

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
        <div className="w-full max-w-[1100px] border-4 border-gray-400 bg-neutral-950">
          {/* Portada: primera foto a todo el ancho */}
          <section className="relative h-64 md:h-[420px] overflow-hidden">
            <FotoEntera src={photos[0]} alt={name} className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end gap-4 p-4 md:p-8">
              <div className="flex h-20 w-24 shrink-0 items-center rounded-xl border-4 border-gray-300 bg-black p-2 md:h-32 md:w-40">
                <img src={logo} alt={`Logo ${name}`} className="h-full w-full object-contain" />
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
                {!esResto && (
                  <div className="mt-1 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
                    <span className="text-xs font-bold tracking-[0.2em] text-green-400">ONLINE</span>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Contacto */}
          <section className="grid gap-3 border-y-4 border-gray-400 p-4 md:grid-cols-[1fr_auto] md:items-center md:px-8">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white md:text-base">
              <span className="flex items-center gap-2">
                <MapPin size={18} className="shrink-0" /> {direccionCompleta(boliche)}
              </span>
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
            <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
              {photos.slice(0, cuantas).map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setFoto(i)}
                  className="mb-3 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded border-4 border-gray-400 transition hover:border-white"
                  aria-label={`Ver foto ${i + 1} de ${name}`}
                >
                  <img src={src} alt={`${name} foto ${i + 1}`} className="block h-auto w-full" />
                </button>
              ))}
            </div>
            {cuantas < photos.length && (
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setCuantas((c) => c + FOTOS_POR_TANDA)}
                  className="rounded border-2 border-white px-6 py-2 font-semibold transition hover:bg-white/10"
                >
                  Ver más fotos ({photos.length - cuantas})
                </button>
              </div>
            )}
          </section>

          {iframe && (
            <section className="flex justify-center px-4 pb-8">
              <iframe
                src={iframe}
                title={`Video de ${name}`}
                width="267"
                height="476"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </section>
          )}

          {/* Otros boliches de la misma región */}
          <section className="px-4 pb-8 md:px-8">
            {esResto ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {otros.map((r) => (
                  <TarjetaLugar key={r.slug} lugar={r} />
                ))}
              </div>
            ) : (
              <TubosBoliches title={region} clubs={otros} />
            )}
          </section>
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
  const musica = useMusic();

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
          onPlay={musica.pausar} // que no suenen las dos cosas a la vez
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
