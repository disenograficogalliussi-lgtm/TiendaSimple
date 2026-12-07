import ProductoCard from '../components/ProductoCard';

export default function Catalogo({ productos, cargando, error }) {
  return (
    <section className="catalogo" aria-labelledby="titulo-catalogo">
      <div className="catalogo-encabezado">
        <div><p className="indicador-seccion">FERRETERÍA / PRODUCTOS</p><h1 id="titulo-catalogo">Nuestro catálogo</h1><p className="intro">Herramientas y artículos para arreglos, obra y mantenimiento.</p></div>
        <span className="contador">{cargando ? 'Cargando…' : `${productos.length} artículos`}</span>
      </div>
      <div className="franja-info"><span className="franja-punto" aria-hidden="true" /> Productos para tus proyectos, en un solo lugar.</div>
      {cargando && <p role="status">Cargando productos…</p>}
      {error && <p role="alert">{error}</p>}
      {!cargando && !error && (
        <div className="productos-grid">
          {productos.map((producto) => <ProductoCard key={producto.id} producto={producto} />)}
        </div>
      )}
    </section>
  );
}
