import { Link } from 'react-router-dom';
import { formatearPrecio } from '../data/productos';

// Componente reutilizable: recibe un producto por props.
export default function ProductoCard({ producto }) {
  return (
    <article className="producto-card">
      <Link className="producto-imagen" to={`/producto/${producto.id}`} aria-label={`Ver ${producto.nombre}`}>
        <img src={producto.imagen} alt={producto.nombre} loading="lazy" />
      </Link>
      <div className="producto-contenido">
        <span className="categoria">{producto.categoria}</span>
        <h2><Link to={`/producto/${producto.id}`}>{producto.nombre}</Link></h2>
        <p className="descripcion">{producto.descripcion}</p>
        <div className="producto-pie"><strong className="precio">{formatearPrecio(producto.precio)}</strong><Link className="boton" to={`/producto/${producto.id}`}>Ver producto <span aria-hidden="true">→</span></Link></div>
      </div>
    </article>
  );
}
