import React, { useEffect } from "react";
import {
  ListMusic,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { useMusic } from "../context/MusicContext";
import LogoBRC from "./LogoBRC";

/**
 * Reproductor con 3 listas de 30 temas (pedido del cliente, 5/12/26).
 * - MusicPlayer: controles chicos, van dentro de la página.
 * - VideoSeleccionado: el cuadro de la Home con la imagen del tema elegido.
 * - MusicPlayerGrande: pantalla completa con la lista; se monta una sola vez en App.
 * Los tres manejan el mismo video (ver MusicContext).
 */
export default function MusicPlayer() {
  return <PlayerCard />;
}

export function VideoSeleccionado() {
  const m = useMusic();
  return (
    <div className="overflow-hidden rounded-lg border-4 border-black bg-black text-white">
      <div
        ref={m.setSlotHome}
        className="relative aspect-video w-full bg-cover bg-center"
        style={{ backgroundImage: `url(https://i.ytimg.com/vi/${m.tema.id}/hqdefault.jpg)` }}
      >
        {!m.iniciado && <LogoEnImagen />}
        {!m.iniciado && (
          <button
            type="button"
            onClick={m.toggle}
            className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/30 transition hover:bg-black/10"
            aria-label={`Reproducir ${m.tema.artista} ${m.tema.titulo}`}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-lg">
              <Play size={30} fill="white" className="ml-1" />
            </span>
          </button>
        )}
      </div>
      <div className="@container px-3 py-2 text-center font-bold leading-tight">
        {/* Con el video andando el logo baja acá: YouTube no permite tapar su reproductor */}
        {m.iniciado && <LogoBRC className="mb-2 h-[17cqw]" />}
        <div className="truncate">{m.tema.artista}</div>
        <div className="truncate">{m.tema.titulo}</div>
      </div>
    </div>
  );
}

// Logo bien visible dentro de la imagen del tema (pedido del cliente, 18/12/26)
function LogoEnImagen() {
  return (
    <div className="@container pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center bg-gradient-to-b from-black via-black/75 to-transparent pb-8 pt-2">
      <LogoBRC className="h-[19.5cqw]" /> {/* ocupa casi todo el ancho de la imagen */}
    </div>
  );
}

export function MusicPlayerGrande() {
  const { grande, setGrande } = useMusic();

  // Esc cierra la vista grande
  useEffect(() => {
    if (!grande) return;
    const onKey = (e) => e.key === "Escape" && setGrande(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [grande, setGrande]);

  if (!grande) return null;
  return (
    <div
      className="fixed inset-0 z-[100000] flex items-center justify-center bg-black/90 p-3 md:p-6"
      onClick={() => setGrande(false)}
    >
      <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <PlayerCard grande />
      </div>
    </div>
  );
}

function PlayerCard({ grande = false }) {
  const m = useMusic();
  const t = m.tema;
  const pildora = (activo) =>
    `flex items-center gap-1 rounded-full px-3 py-1 ${
      activo ? "bg-white text-black font-semibold" : "bg-white/10 hover:bg-white/20"
    }`;

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border-4 border-gray-400 bg-neutral-950 text-white shadow-lg ${
        grande ? "flex max-h-[94vh] flex-col" : "max-w-sm mx-auto"
      }`}
    >
      {/* Franja negra superior */}
      <div className="flex shrink-0 items-center justify-between gap-2 bg-black px-3 py-2">
        <span className="flex items-center">
          <LogoBRC className={grande ? "h-10 md:h-12" : "h-8"} />
        </span>
        <button
          type="button"
          onClick={() => m.setGrande(!grande)}
          className="rounded p-1 hover:bg-white/10"
          aria-label={grande ? "Achicar reproductor" : "Agrandar reproductor"}
          title={grande ? "Achicar" : "Pantalla completa"}
        >
          {grande ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>
      <div className="flex shrink-0 justify-center bg-black">
        <img src="/fotos/logos-boliches/youtube-music-negro.png" alt="YouTube Music" className="h-9 w-auto" />
      </div>

      <div className={grande ? "grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[3fr_2fr] md:overflow-hidden" : ""}>
        <div className={grande ? "min-w-0 md:overflow-y-auto" : ""}>
          {grande && (
            <div
              ref={m.setSlotGrande}
              className="relative aspect-video w-full bg-black bg-cover bg-center"
              style={{ backgroundImage: `url(https://i.ytimg.com/vi/${t.id}/hqdefault.jpg)` }}
            >
              {!m.iniciado && <LogoEnImagen />}
            </div>
          )}

          {/* Listas */}
          <div className="flex flex-wrap justify-center gap-2 px-3 pt-3 text-xs">
            {m.listas.map((l, n) => (
              <button key={l.nombre} onClick={() => m.elegirLista(n)} className={pildora(n === m.listaIdx)}>
                {l.nombre}
              </button>
            ))}
          </div>

          {/* Tema actual: dos renglones en negrita */}
          <div className="px-4 pt-3 text-center font-bold leading-tight">
            <div className="text-[11px] font-semibold text-white/60">BRCconnection.com · Tema {t.numero}</div>
            <div className={`truncate ${grande ? "text-xl" : "text-sm"}`}>{t.artista}</div>
            <div className={`truncate ${grande ? "text-xl" : "text-sm"}`}>{t.titulo}</div>
          </div>

          <div className="mx-4 mt-3 h-1 overflow-hidden rounded-full bg-gray-700">
            <div className="h-full bg-red-600 transition-[width] duration-300" style={{ width: `${m.progreso * 100}%` }} />
          </div>

          <div className="flex items-center justify-center gap-3 py-3">
            <button onClick={m.anterior} className="rounded-full p-2 hover:bg-white/10" aria-label="Tema anterior">
              <SkipBack size={20} />
            </button>
            <button
              onClick={m.toggle}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 shadow hover:bg-red-500"
              aria-label={m.playing ? "Pausa" : "Reproducir"}
            >
              {m.playing ? <Pause size={22} fill="white" /> : <Play size={22} fill="white" className="ml-0.5" />}
            </button>
            <button onClick={m.siguiente} className="rounded-full p-2 hover:bg-white/10" aria-label="Tema siguiente">
              <SkipForward size={20} />
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-2 px-3 pb-3 text-xs">
            <button onClick={() => m.setModo("orden")} className={pildora(m.modo === "orden")}>
              <Repeat size={12} /> Los 30 en orden
            </button>
            <button
              onClick={() => {
                m.setModo("elegir");
                if (!grande) m.setGrande(true);
              }}
              className={pildora(m.modo === "elegir")}
            >
              <ListMusic size={12} /> Elegir tema
            </button>
          </div>

          {m.error && <div className="pb-2 text-center text-xs text-red-300">{m.error}</div>}
        </div>

        {grande && (
          <ol className="border-t border-white/30 md:overflow-y-auto md:border-l md:border-t-0">
            {m.temas.map((c, i) => {
              const activo = i === m.index;
              return (
                <li key={c.id}>
                  <button
                    onClick={() => m.irA(i)}
                    className={`flex w-full items-center gap-3 px-4 py-2 text-left text-sm hover:bg-white/10 ${
                      activo ? "bg-white/10 text-red-400" : ""
                    }`}
                  >
                    <span className="w-6 text-right font-mono text-white/50">{c.numero}</span>
                    <span className="min-w-0 flex-1 font-bold leading-tight">
                      <span className="block truncate">{c.artista}</span>
                      <span className="block truncate">{c.titulo}</span>
                    </span>
                    {activo && m.playing && <span className="text-xs">▶</span>}
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
