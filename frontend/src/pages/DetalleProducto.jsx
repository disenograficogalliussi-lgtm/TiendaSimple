import { Link, useParams } from 'react-router-dom';
import { formatearPrecio, productos } from '../data/productos';

export default function DetalleProducto() {
  const { id } = useParams(); // Los parámetros de URL llegan como texto.
  const producto = productos.find((item) => item.id === Number(id));

  if (!producto) return <section className="estado-vacio"><h1>Producto no encontrado</h1><p>No encontramos ese artículo en el catálogo.</p><Link className="boton" to="/">Volver al catálogo</Link></section>;

  return (
    <section className="detalle-seccion">
      <nav aria-label="Ruta de navegación" className="breadcrumb"><Link to="/">Productos</Link><span aria-hidden="true">/</span><span>{producto.nombre}</span></nav>
      <div className="detalle-card">
        <div className="detalle-imagen"><img src={producto.imagen} alt={producto.nombre} /></div>
        <div className="detalle-info"><p className="indicador-seccion">{producto.categoria}</p><h1>{producto.nombre}</h1><p className="detalle-descripcion">{producto.descripcion}</p><div className="detalle-separador" /><p className="precio-etiqueta">PRECIO DE REFERENCIA</p><strong className="detalle-precio">{formatearPrecio(producto.precio)}</strong><p className="detalle-nota">Producto y precio ficticios para este catálogo.</p><Link className="boton boton-volver" to="/">← Volver a productos</Link></div>
      </div>
    </section>
  );
}
