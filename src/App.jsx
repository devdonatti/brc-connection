import React from "react";
import Home from "./pages/Home";
import Noche from "./pages/Noche";
import TikTokBariloche from "./components/TikTokEmbed";
import Layout from "./components/Layout/Layout";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HeroBanner from "./pages/HeroBanner";
import Resto from "./components/Restos";
import Hospedajes from "./components/Hospedajes";
import Contacto from "./pages/Contacto";
import Boliche from "./pages/Boliche";
import Proximamente from "./pages/Proximamente";
import { seccionesPendientes } from "./data/secciones";
import { MusicProvider } from "./context/MusicContext";
import { MusicPlayerGrande } from "./components/MusicPlayer";

export default function App() {
  return (
    <Router>
      <MusicProvider>
      <MusicPlayerGrande />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brcnight" element={<Noche region="Bariloche at Night"><TikTokBariloche /></Noche>} />
          <Route path="/herobanner" element={<HeroBanner />} />
          <Route path="/restos" element={<Resto />} />
          <Route path="/argentinanight" element={<Noche />} />
          <Route path="/cbanight" element={<Noche region="Villa Carlos Paz at Night" />} />
          <Route path="/hospedajes" element={<Hospedajes />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/boliches/:slug" element={<Boliche />} />
          <Route path="/restos/:slug" element={<Boliche tipo="resto" />} />

          {seccionesPendientes.map((s) => (
            <Route
              key={s.path}
              path={s.path}
              element={<Proximamente title={s.title} />}
            />
          ))}

          <Route
            path="*"
            element={<Proximamente title="Página no encontrada" />}
          />
        </Routes>
      </Layout>
      </MusicProvider>
    </Router>
  );
}
