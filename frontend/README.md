# TiendaSimple — TP1 de Tecnologías Web (UNL, 2026)

Aplicación de página única (SPA) creada con React, Vite y React Router. Presenta un catálogo ficticio de ferretería con seis productos definidos directamente en `src/data/productos.js`. No utiliza backend ni API.

## Requisitos para ejecutarla

- Node.js 18 o superior (se recomienda una versión LTS compatible con Vite 5).
- npm (se instala con Node.js).

## Cómo ejecutar el proyecto

1. Abrir esta carpeta en Visual Studio Code.
2. Abrir una terminal integrada: **Terminal > Nueva terminal**.
3. Ejecutar:

   ```bash
   npm.cmd install
   npm.cmd run dev
   ```

4. Abrir en el navegador la dirección local que muestre Vite (normalmente `http://localhost:5173/`).
5. Detener el servidor desde la terminal con `Ctrl + C`.

## Requisitos del TP1 implementados

- **Datos locales:** seis productos con nombre, precio y descripción, sin backend ni API.
- **Vista Catálogo:** ruta `/`, presenta todas las tarjetas.
- **Vista Detalle:** ruta `/producto/:id`, presenta un producto según el identificador de la URL.
- **Enrutamiento del cliente:** `BrowserRouter`, `Routes`, `Route`, `Link` y `useParams` de React Router permiten navegar sin recargar el documento completo.
- **Componente reutilizable:** `ProductoCard` recibe por props los datos de cada producto.
- **Manejo de errores:** las rutas desconocidas y los ID inexistentes muestran un mensaje y un enlace de regreso.

## Archivos principales

- `src/data/productos.js`: catálogo fijo y formato de precios.
- `src/components/ProductoCard.jsx`: tarjeta reutilizable.
- `src/pages/Catalogo.jsx`: listado del catálogo.
- `src/pages/DetalleProducto.jsx`: vista de detalle.
- `src/App.jsx`: navegación y rutas.
- `public/productos/`: ilustraciones SVG locales, sin descargas externas.
- `src/main.jsx`: punto de entrada y configuración del router.
- `src/index.css`: presentación visual adaptable a distintas pantallas.

## Verificación manual recomendada

1. Ver que aparezcan seis productos en `/`.
2. Entrar en **Ver detalle** y comprobar que la URL cambie a `/producto/1` (u otro ID) y muestre el producto correcto.
3. Volver usando **Volver al catálogo** y los botones **Atrás** y **Adelante** del navegador.
4. Verificar que no se descargue un nuevo documento HTML al cambiar de vista desde los enlaces internos (pestaña Network del navegador).
5. Abrir `/producto/999` y comprobar el mensaje **Producto no encontrado**.

## Compilación

```bash
npm.cmd run build
```

Genera la carpeta `dist` para despliegue. No es necesario entregar `dist` ni `node_modules`.

## Nota sobre el TP2 y TP3

La estructura separa datos, componentes y páginas para que pueda ampliarse en futuros trabajos prácticos.

## Presentación visual

Las seis ilustraciones de productos se guardan localmente en `public/productos/`. Son dibujos SVG originales del proyecto (no fotografías ni imágenes de marcas comerciales). Se evita depender de recursos externos al abrir el catálogo.
