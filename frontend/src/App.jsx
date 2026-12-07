import { Link, Route, Routes } from 'react-router-dom';
import Catalogo from './pages/Catalogo';
import DetalleProducto from './pages/DetalleProducto';

export default function App() {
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
          <Route path="/" element={<Catalogo />} />
          <Route path="/producto/:id" element={<DetalleProducto />} />
          <Route path="*" element={<section className="estado-vacio"><h1>Página no encontrada</h1><p>La dirección que ingresaste no existe.</p><Link className="boton" to="/">Ver productos</Link></section>} />
        </Routes>
      </main>
      <footer className="footer"><div className="contenedor footer-contenido"><span><strong>TiendaSimple</strong> · Ferretería</span><span>Precios de referencia · Catálogo ficticio</span></div></footer>
    </div>
  );
}
