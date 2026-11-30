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

/**
 * Reproductor "30 grandes éxitos" (pedido del cliente):
 * - Franja negra arriba con BRCconnection.com centrado y ▶ rojo + YouTube en blanco.
 * - Dos tamaños: chico (dentro de la página) y grande (pantalla completa).
 *   La música nunca se corta al pasar de uno a otro.
 * - Dos modos: los 30 temas en orden, o elegir tema por tema.
 */
// Versión chica: va dentro de la página (puede haber más de una, comparten el mismo audio)
export default function MusicPlayer() {
  return <PlayerCard />;
}

// Versión grande: se monta una sola vez en App, arriba de todas las páginas
export function MusicPlayerGrande() {
  const m = useMusic();

  // Esc cierra la vista grande
  useEffect(() => {
    if (!m.grande) return;
    const onKey = (e) => e.key === "Escape" && m.setGrande(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [m.grande, m]);

  if (!m.grande) return null;
  return (
    <>
      {(
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 p-3 md:p-8"
          onClick={() => m.setGrande(false)}
        >
          <div
            className="w-full max-w-3xl max-h-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <PlayerCard grande />
          </div>
        </div>
      )}
    </>
  );
}

function PlayerCard({ grande = false }) {
  const m = useMusic();
  const t = m.tema;

  return (
    <div
      className={`w-full overflow-hidden rounded-xl bg-neutral-900 text-white shadow-lg ring-1 ring-white/30 ${
        grande ? "flex max-h-[90vh] flex-col" : "max-w-sm mx-auto"
      }`}
    >
      {/* Franja negra superior */}
      <div className="flex items-center justify-between gap-2 bg-black px-3 py-2">
        <span className="flex items-center gap-1 text-[11px] font-bold">
          <span className="flex h-4 w-6 items-center justify-center rounded bg-red-600">
            <Play size={10} fill="white" />
          </span>
          YouTube
        </span>
        <span className="flex items-center">
          <img src="/fotos/logoo.png" alt="BRC" className="h-6 md:h-7 w-auto" />
          <img src="/fotos/conectt.png" alt="connection.com" className="-ml-1 h-4 md:h-5 w-auto" />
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

      {/* Tema actual: dos renglones en negrita */}
      <div className={`px-4 text-center font-bold leading-tight ${grande ? "pt-6" : "pt-3"}`}>
        <div className="text-[11px] font-semibold text-white/50">
          30 grandes éxitos · Tema {t.numero} de {m.canciones.length}
        </div>
        {t.artista && <div className={`truncate ${grande ? "text-2xl" : "text-sm"}`}>{t.artista}</div>}
        <div className={`truncate ${grande ? "text-2xl md:text-3xl" : "text-sm md:text-base"}`}>
          {t.titulo}
        </div>
      </div>

      {/* Progreso */}
      <div className="mx-4 mt-3 h-1 overflow-hidden rounded-full bg-gray-700">
        <div className="h-full bg-red-600 transition-[width] duration-300" style={{ width: `${m.progreso * 100}%` }} />
      </div>

      {/* Controles */}
      <div className="flex items-center justify-center gap-3 py-3">
        <button onClick={m.anterior} className="rounded-full p-2 hover:bg-white/10" aria-label="Tema anterior">
          <SkipBack size={20} />
        </button>
        <button
          onClick={m.toggle}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 hover:bg-red-500 shadow"
          aria-label={m.playing ? "Pausa" : "Reproducir"}
        >
          {m.playing ? <Pause size={22} fill="white" /> : <Play size={22} fill="white" className="ml-0.5" />}
        </button>
        <button onClick={m.siguiente} className="rounded-full p-2 hover:bg-white/10" aria-label="Tema siguiente">
          <SkipForward size={20} />
        </button>
      </div>

      {/* Modo */}
      <div className="flex justify-center gap-2 px-4 pb-3 text-xs">
        <button
          onClick={() => m.setModo("orden")}
          className={`flex items-center gap-1 rounded-full px-3 py-1 ${
            m.modo === "orden" ? "bg-white text-black font-semibold" : "bg-white/10"
          }`}
        >
          <Repeat size={12} /> Los 30 en orden
        </button>
        <button
          onClick={() => {
            m.setModo("elegir");
            if (!grande) m.setGrande(true);
          }}
          className={`flex items-center gap-1 rounded-full px-3 py-1 ${
            m.modo === "elegir" ? "bg-white text-black font-semibold" : "bg-white/10"
          }`}
        >
          <ListMusic size={12} /> Elegir tema
        </button>
      </div>

      {m.error && <div className="pb-2 text-center text-xs text-white/60">{m.error}</div>}

      {/* Lista de temas: solo en la vista grande */}
      {grande && (
        <ol className="min-h-0 flex-1 overflow-y-auto border-t border-white/20">
          {m.canciones.map((c, i) => {
            const activo = i === m.index;
            return (
              <li key={c.numero}>
                <button
                  onClick={() => m.irA(i)}
                  className={`flex w-full items-center gap-3 px-4 py-2 text-left text-sm hover:bg-white/10 ${
                    activo ? "bg-white/10 text-red-400" : ""
                  }`}
                >
                  <span className="w-6 text-right font-mono text-white/50">{c.numero}</span>
                  <span className="min-w-0 flex-1 font-bold leading-tight">
                    {c.artista && <span className="block truncate">{c.artista}</span>}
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
  );
}
