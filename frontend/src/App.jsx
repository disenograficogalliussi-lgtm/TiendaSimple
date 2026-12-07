import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Catalogo from './pages/Catalogo';
import DetalleProducto from './pages/DetalleProducto';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function cargarProductos() {
      try {
        const respuesta = await fetch(`${API_URL}/api/productos`, { signal: controller.signal });
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        const datos = await respuesta.json();
        if (!Array.isArray(datos)) throw new Error('Respuesta inválida');
        setProductos(datos);
      } catch (err) {
        if (err.name !== 'AbortError') setError('No se pudo cargar el catálogo. Comprobá que el servidor esté funcionando.');
      } finally {
        if (!controller.signal.aborted) setCargando(false);
      }
    }
    cargarProductos();
    return () => controller.abort();
  }, []);

  return (
    <div className="app">
      <div className="barra-superior">CATÁLOGO ONLINE · ARTÍCULOS DE FERRETERÍA</div>
      <header className="sitio-header">
        <div className="contenedor header-contenido">
          <Link to="/" className="marca" aria-label="TiendaSimple, ir al catálogo">
            <span className="marca-simbolo" aria-hidden="true">T<span>.</span></span>
            <span>Tienda<strong>Simple</strong><small>FERRETERÍA</small></span>
          </Link>
          <nav aria-label="Navegación principal"><Link to="/" className="nav-link">Productos</Link></nav>
        </div>
      </header>
      <main className="contenedor contenido-principal">
        <Routes>
          <Route path="/" element={<Catalogo productos={productos} cargando={cargando} error={error} />} />
          <Route path="/producto/:id" element={<DetalleProducto productos={productos} cargando={cargando} error={error} />} />
          <Route path="*" element={<section className="estado-vacio"><h1>Página no encontrada</h1><p>La dirección que ingresaste no existe.</p><Link className="boton" to="/">Ver productos</Link></section>} />
        </Routes>
      </main>
      <footer className="footer"><div className="contenedor footer-contenido"><span><strong>TiendaSimple</strong> · Ferretería</span><span>Precios de referencia · Catálogo ficticio</span></div></footer>
    </div>
  );
}
