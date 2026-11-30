import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { canciones } from "../data/canciones";

/**
 * Un único reproductor para todo el portal.
 * El <audio> vive acá (arriba de las rutas), así la música no se corta
 * al agrandar/achicar el reproductor ni al cambiar de página.
 *
 * Modos (pedido del cliente):
 *  - "orden": los 30 temas uno detrás del otro.
 *  - "elegir": el usuario elige tema por tema; al terminar uno se detiene.
 */
const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [modo, setModo] = useState("orden");
  const [progreso, setProgreso] = useState(0);
  const [grande, setGrande] = useState(false);
  const [error, setError] = useState(null);
  const modoRef = useRef(modo);
  modoRef.current = modo;

  const total = canciones.length;
  const tema = canciones[index];

  const play = async () => {
    try {
      await audioRef.current?.play();
      setError(null);
    } catch {
      setError("Tocá ▶ para escuchar");
    }
  };
  const pause = () => audioRef.current?.pause();
  const toggle = () => (playing ? pause() : play());

  const irA = (i) => {
    setIndex(((i % total) + total) % total);
    setPendientePlay(true);
  };
  const siguiente = () => irA(index + 1);
  const anterior = () => irA(index - 1);

  // Cuando cambia el tema, si corresponde, arranca solo
  const [pendientePlay, setPendientePlay] = useState(false);
  useEffect(() => {
    if (!pendientePlay) return;
    setPendientePlay(false);
    play();
  }, [index, pendientePlay]);

  const onEnded = () => {
    if (modoRef.current === "orden") {
      setIndex((i) => (i + 1) % total);
      setPendientePlay(true);
    } else {
      setPlaying(false);
    }
  };

  const valor = {
    canciones,
    tema,
    index,
    playing,
    progreso,
    modo,
    setModo,
    grande,
    setGrande,
    error,
    play,
    pause,
    toggle,
    irA,
    siguiente,
    anterior,
  };

  return (
    <MusicContext.Provider value={valor}>
      {children}
      <audio
        ref={audioRef}
        src={tema.file}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={onEnded}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          setProgreso(a.duration ? a.currentTime / a.duration : 0);
        }}
        className="hidden"
      />
    </MusicContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useMusic = () => useContext(MusicContext);
