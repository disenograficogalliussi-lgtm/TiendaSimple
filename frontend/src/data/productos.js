// Catálogo local: en este TP no se utiliza backend ni API.
export const productos = [
  {
    id: 1,
    nombre: 'Martillo de carpintero',
    precio: 14500,
    categoria: 'Herramientas manuales',
    descripcion: 'Martillo de acero con mango ergonómico, ideal para tareas de carpintería y reparaciones del hogar.',
    imagen: '/productos/martillo.svg',
  },
  {
    id: 2,
    nombre: 'Destornilladores (6 piezas)',
    precio: 18900,
    categoria: 'Herramientas manuales',
    descripcion: 'Juego de seis destornilladores con puntas planas y Phillips de distintos tamaños y mangos antideslizantes.',
    imagen: '/productos/destornilladores.svg',
  },
  {
    id: 3,
    nombre: 'Taladro eléctrico',
    precio: 79900,
    categoria: 'Herramientas eléctricas',
    descripcion: 'Taladro eléctrico de 650 W con velocidad variable y función percutora para trabajos en madera, metal y mampostería.',
    imagen: '/productos/taladro.svg',
  },
  {
    id: 4,
    nombre: 'Cinta métrica de 5 m',
    precio: 7900,
    categoria: 'Medición',
    descripcion: 'Cinta métrica retráctil de cinco metros con bloqueo de hoja, escala milimétrica y carcasa resistente.',
    imagen: '/productos/cinta.svg',
  },
  {
    id: 5,
    nombre: 'Llave ajustable de 10 pulgadas',
    precio: 22900,
    categoria: 'Herramientas manuales',
    descripcion: 'Llave ajustable de acero con apertura regulable, adecuada para ajustar y aflojar tuercas de diferentes medidas.',
    imagen: '/productos/llave.svg',
  },
  {
    id: 6,
    nombre: 'Pincel de 2 pulgadas',
    precio: 5900,
    categoria: 'Pintura',
    descripcion: 'Pincel de cerdas sintéticas de dos pulgadas para aplicar pinturas al agua, barnices y selladores.',
    imagen: '/productos/pincel.svg',
  },
];

export const formatearPrecio = (precio) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(precio);
