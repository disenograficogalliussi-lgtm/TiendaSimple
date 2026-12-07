# TiendaSimple — TP2 Integrador
## Tecnologías Web — UNL

Continuación del TP1 aprobado. TiendaSimple es una aplicación web con frontend React/Vite y backend Node.js/Express. El frontend obtiene los seis productos mediante una petición HTTP a la API propia.

## Enlaces públicos

- **Frontend (Netlify):** https://tiendasimple-34qv.netlify.app/
- **Backend — API de productos (Render):** https://tiendasimple-api-galliussi.onrender.com/api/productos
- **Repositorio GitHub:** https://github.com/disenograficogalliussi-lgtm/TiendaSimple
- **Tablero Kanban público:** https://github.com/users/disenograficogalliussi-lgtm/projects/1

## Tecnologías utilizadas

- Frontend: React, Vite y React Router.
- Backend: Node.js, Express y CORS.
- Contenedores: Docker.
- Control de versiones: Git y GitHub.
- Integración continua: GitHub Actions.
- Despliegue: Netlify y Render.
- Gestión de tareas: GitHub Projects (Kanban).

## Ejecución local

Se requieren Node.js y npm.

### Backend

```powershell
cd backend
npm install
npm run dev
```

Endpoint local: http://localhost:3000/api/productos

Devuelve un arreglo JSON con seis productos.

### Frontend

En otra terminal:

```powershell
cd frontend
npm install
npm run dev
```

Abrir http://localhost:5173

El frontend consulta la API mediante `fetch`. Para utilizar otro backend, configurar la variable `VITE_API_URL` con su URL base, sin `/api/productos`.

## Docker

Desde la raíz del repositorio:

```powershell
docker build -t tiendasimple-backend ./backend
docker run --rm -p 3000:3000 tiendasimple-backend
```

La API queda disponible en http://localhost:3000/api/productos

## Organización del repositorio

- `frontend/`: aplicación React.
- `backend/`: API Express y Dockerfile.
- `.github/workflows/docker-build.yml`: workflow de GitHub Actions.
- `KANBAN-TAREAS.md`: planificación de tareas.
- `README.md`: documentación y enlaces públicos.

## Git y GitHub Actions

El backend se desarrolló en la rama `feature/backend-productos` y se integró en `main` mediante Pull Request.

El workflow de GitHub Actions construye la imagen Docker del backend cuando se realiza un push a `main`.

## Publicación

### Frontend — Netlify

- Directorio base: `frontend`
- Comando de compilación: `npm run build`
- Directorio de publicación: `dist`
- Variable `VITE_API_URL`: `https://tiendasimple-api-galliussi.onrender.com`

La aplicación incluye una regla de redirección para que React Router funcione al recargar las páginas de detalle.

### Backend — Render

- Servicio web construido con Docker.
- Directorio del backend: `backend`.
- Endpoint publicado: `/api/productos`.
- El servidor utiliza la variable de entorno `PORT` proporcionada por el entorno.

## Gestión ágil — Kanban

El tablero público de GitHub Projects contiene nueve tareas organizadas en los estados `Todo`, `In Progress` y `Done`.

Enlace: https://github.com/users/disenograficogalliussi-lgtm/projects/1

## Pruebas realizadas

- Se verificó el funcionamiento local del backend.
- Se construyó y ejecutó el contenedor Docker.
- Se comprobó la respuesta JSON con seis productos.
- Se verificó el frontend publicado en Netlify.
- Se comprobó la navegación del catálogo y el detalle de los productos.
- Se verificó una ejecución exitosa de GitHub Actions.

## Entrega

Archivo: `TP2-Galliussi.zip`.

El ZIP contiene el código fuente, el Dockerfile, la configuración de GitHub Actions, la documentación y los enlaces públicos. No incluye `node_modules`, `dist` ni el historial `.git`.