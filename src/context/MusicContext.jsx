import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Maximize2, X } from "lucide-react";
import { listas } from "../data/listas";

/**
 * Un único reproductor de YouTube para todo el portal.
 * El video vive acá (arriba de las rutas) y se ubica encima del lugar que
 * corresponda: el cuadro de la Home, la vista grande, o una ventanita abajo a la
 * izquierda en el resto de las páginas. Como nunca se desmonta, la música no se
 * corta al agrandar, achicar ni cambiar de página.
 *
 * Modos (pedido del cliente):
 *  - "orden": los 30 temas de la lista, uno detrás del otro.
 *  - "elegir": el usuario elige tema por tema; al terminar uno se detiene.
 */
const MusicContext = createContext(null);

let apiPromise;
const cargarApi = () => {
  apiPromise ??= new Promise((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT);
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => {
      apiPromise = undefined;
      reject(new Error("No se pudo cargar YouTube"));
    };
    document.head.appendChild(s);
  });
  return apiPromise;
};

export function MusicProvider({ children }) {
  const [listaIdx, setListaIdx] = useState(0);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [iniciado, setIniciado] = useState(false);
  const [modo, setModo] = useState("orden");
  const [progreso, setProgreso] = useState(0);
  const [grande, setGrande] = useState(false);
  const [error, setError] = useState(null);

  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const creandoRef = useRef(false);
  const pedidoRef = useRef(null); // último video pedido mientras carga YouTube
  const fallosRef = useRef(0);

  const temas = listas[listaIdx].temas;
  const tema = temas[index];

  // Los eventos de YouTube se registran una sola vez: leen siempre el estado actual
  const estado = useRef({});
  useEffect(() => {
    estado.current = { listaIdx, index, modo };
  });

  const reproducir = (lista, i) => {
    const t = listas[lista].temas[i];
    setListaIdx(lista);
    setIndex(i);
    setProgreso(0);
    setIniciado(true);
    setError(null);
    pedidoRef.current = t.id;

    if (playerRef.current) {
      playerRef.current.loadVideoById(t.id);
      return;
    }
    if (creandoRef.current) return;
    creandoRef.current = true;
    cargarApi()
      .then((YT) => {
        const div = document.createElement("div");
        hostRef.current.replaceChildren(div);
        const inicial = pedidoRef.current;
        new YT.Player(div, {
          width: "100%",
          height: "100%",
          videoId: inicial,
          playerVars: { autoplay: 1, playsinline: 1, rel: 0 },
          events: {
            onReady: (e) => {
              playerRef.current = e.target;
              if (pedidoRef.current !== inicial)
                e.target.loadVideoById(pedidoRef.current);
              else e.target.playVideo();
            },
            onStateChange: ({ data }) => {
              if (data === YT.PlayerState.PLAYING) {
                fallosRef.current = 0;
                setPlaying(true);
              } else if (data === YT.PlayerState.PAUSED) {
                setPlaying(false);
              } else if (data === YT.PlayerState.ENDED) {
                setPlaying(false);
                if (estado.current.modo === "orden") avanzar(1);
              }
            },
            // Video dado de baja o bloqueado: pasa al siguiente
            onError: () => {
              fallosRef.current += 1;
              if (fallosRef.current < 5) avanzar(1);
              else setError("No se pudieron reproducir los videos");
            },
          },
        });
      })
      .catch(() => {
        creandoRef.current = false;
        setIniciado(false);
        setError("No se pudo conectar con YouTube");
      });
  };

  const avanzar = (paso) => {
    const { listaIdx: l, index: i } = estado.current;
    const total = listas[l].temas.length;
    reproducir(l, (i + paso + total) % total);
  };

  const toggle = () => {
    if (!playerRef.current) reproducir(listaIdx, index);
    else if (playing) playerRef.current.pauseVideo();
    else playerRef.current.playVideo();
  };

  // Cambiar de lista no corta lo que suena: solo si ya estaba sonando pasa al primero
  const elegirLista = (n) => {
    if (n === listaIdx) return;
    if (iniciado) reproducir(n, 0);
    else {
      setListaIdx(n);
      setIndex(0);
    }
  };

  const cerrar = () => {
    playerRef.current?.pauseVideo();
    setIniciado(false);
    setGrande(false);
  };

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      const p = playerRef.current;
      const d = p?.getDuration?.();
      if (d) setProgreso(p.getCurrentTime() / d);
    }, 500);
    return () => clearInterval(t);
  }, [playing]);

  // Lugares de la página donde se apoya el video
  const [slotHome, setSlotHome] = useState(null);
  const [slotGrande, setSlotGrande] = useState(null);

  const valor = {
    listas,
    listaIdx,
    elegirLista,
    temas,
    tema,
    index,
    playing,
    iniciado,
    progreso,
    modo,
    setModo,
    grande,
    setGrande,
    error,
    toggle,
    pausar: () => playerRef.current?.pauseVideo(),
    irA: (i) => reproducir(listaIdx, i),
    siguiente: () => avanzar(1),
    anterior: () => avanzar(-1),
    setSlotHome,
    setSlotGrande,
  };

  return (
    <MusicContext.Provider value={valor}>
      {children}
      <VideoFlotante
        hostRef={hostRef}
        visible={iniciado}
        slot={grande ? slotGrande : slotHome}
        fijo={grande}
        tema={tema}
        onAgrandar={() => setGrande(true)}
        onCerrar={cerrar}
      />
    </MusicContext.Provider>
  );
}

function VideoFlotante({ hostRef, visible, slot, fijo, tema, onAgrandar, onCerrar }) {
  const [caja, setCaja] = useState(null);

  const medir = useCallback(() => {
    if (!slot) return setCaja(null);
    const r = slot.getBoundingClientRect();
    setCaja({
      left: r.left + (fijo ? 0 : window.scrollX),
      top: r.top + (fijo ? 0 : window.scrollY),
      width: r.width,
      height: r.height,
    });
  }, [slot, fijo]);

  useLayoutEffect(() => {
    medir();
    if (!slot) return;
    const ro = new ResizeObserver(medir);
    ro.observe(slot);
    ro.observe(document.body); // si algo de arriba cambia de alto, el cuadro se mueve
    window.addEventListener("resize", medir);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", medir);
    };
  }, [medir, slot]);

  const mini = !slot || !caja;
  const estilo = mini
    ? { position: "fixed", left: 12, bottom: 12, width: 272, zIndex: 9990 }
    : { position: fijo ? "fixed" : "absolute", ...caja, zIndex: fijo ? 100001 : 20 };

  return (
    <div
      style={{ ...estilo, display: visible ? "flex" : "none" }}
      className={`flex-col overflow-hidden bg-black ${
        mini ? "rounded-lg border-[3px] border-gray-400 shadow-2xl" : ""
      }`}
    >
      {mini && (
        <div className="flex items-center gap-1 px-2 py-1 text-xs text-white">
          <span className="min-w-0 flex-1 truncate font-bold">
            {tema.artista} · {tema.titulo}
          </span>
          <button onClick={onAgrandar} className="p-1 hover:bg-white/20 rounded" aria-label="Agrandar reproductor">
            <Maximize2 size={14} />
          </button>
          <button onClick={onCerrar} className="p-1 hover:bg-white/20 rounded" aria-label="Cerrar reproductor">
            <X size={14} />
          </button>
        </div>
      )}
      <div ref={hostRef} className={mini ? "aspect-video w-full" : "h-full w-full"} />
    </div>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useMusic = () => useContext(MusicContext);
