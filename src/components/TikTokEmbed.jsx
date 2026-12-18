import React, { useEffect, useRef } from "react";

const videoId = "7543808966908824850";
const author = "travelrockoficial";
const captionHtml = `
          <a target="_blank" title="@travelrockoficial" href="https://www.tiktok.com/@travelrockoficial?refer=embed">@travelrockoficial</a>
          Día de cerro catedral en nuestra pista exclusiva 🤯🖤🤪
          <a title="travelrock" target="_blank" href="https://www.tiktok.com/tag/travelrock?refer=embed"> #travelrock</a>
          <a title="fyp" target="_blank" href="https://www.tiktok.com/tag/fyp?refer=embed"> #fyp</a>
          <a title="parati" target="_blank" href="https://www.tiktok.com/tag/parati?refer=embed"> #parati</a>
          <a title="cerrocatedral" target="_blank" href="https://www.tiktok.com/tag/cerrocatedral?refer=embed"> #cerrocatedral</a>
          <a target="_blank" title="♬ sonido original - Jake_letras" href="https://www.tiktok.com/music/sonido-original-7205451331992685317?refer=embed"> ♬ sonido original - Jake_letras</a>
        `;

// Video de TikTok que se muestra en Bariloche at Night
export default function TikTokBariloche() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Insertamos el blockquote (igual que el embed oficial)
    const blockquote = document.createElement("blockquote");
    blockquote.className = "tiktok-embed";
    blockquote.setAttribute(
      "cite",
      `https://www.tiktok.com/@${author}/video/${videoId}`
    );
    blockquote.setAttribute("data-video-id", videoId);
    blockquote.style.maxWidth = "605px";
    blockquote.style.minWidth = "325px";

    const section = document.createElement("section");
    // captionHtml se inserta tal cual (trusted). Si viene de usuario, sanitizar.
    section.innerHTML = captionHtml;
    blockquote.appendChild(section);

    // Limpiamos e insertamos
    mount.innerHTML = "";
    mount.appendChild(blockquote);

    // Insertar el script de TikTok para que transforme el blockquote
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.tiktok.com/embed.js";
    document.body.appendChild(script);

    // cleanup: removemos lo que agregamos (blockquote se limpia con mount.innerHTML = "")
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      if (mount) mount.innerHTML = "";
    };
  }, []);

  return (
    <div className="w-full flex justify-center my-6 px-4">
      <div
        ref={mountRef}
        className="w-full max-w-[600px] rounded-lg overflow-hidden bg-gray-900/10 p-2"
        aria-hidden="false"
      />
    </div>
  );
}
