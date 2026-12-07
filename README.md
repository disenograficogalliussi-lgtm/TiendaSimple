# TiendaSimple — TP2 Integrador (Tecnologías Web, UNL)

Continuación del TP1 aprobado. El catálogo muestra los seis productos desde una API Node.js/Express; el frontend está hecho con React, Vite y React Router.

## Ejecución local

Abrí dos terminales, una por carpeta. En Windows PowerShell podés usar `npm.cmd` en lugar de `npm` si está bloqueada la ejecución de `npm.ps1`.

**Terminal 1 — backend:**

```powershell
cd backend
npm.cmd install
npm.cmd run dev
```

Probá `http://localhost:3000/api/productos`: debe devolver un arreglo JSON de 6 productos.

**Terminal 2 — frontend:**

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Entrá a `http://localhost:5173`. El detalle usa los productos recuperados por el frontend; no hay una copia hardcodeada del catálogo.

## Docker (backend)

En la raíz del repositorio:

```powershell
docker build -t tiendasimple-backend ./backend
docker run --rm -p 3000:3000 tiendasimple-backend
```

## Publicación

Frontend: Netlify, con **base directory** `frontend`, **build command** `npm run build`, **publish directory** `dist`; configurar variable de entorno `VITE_API_URL` con la URL HTTPS del backend sin `/api/productos`. Configurar una regla de redirección SPA para poder recargar `/producto/1`.

Backend: Render (web service, Docker), con **root directory** `backend` y Dockerfile en ese directorio. Configurar `FRONTEND_ORIGIN` con la URL pública HTTPS del frontend, sin barra final. El servicio escucha en `PORT` (o 3000 localmente).

Ambos servicios deben conectarse al **mismo repositorio** y tener redespliegue automático en pushes a `main`.

## Evidencia que pide la cátedra (completar con enlaces reales)

- Frontend público: PENDIENTE
- Endpoint del backend (`/api/productos`): PENDIENTE
- Repositorio GitHub: PENDIENTE
- Tablero Kanban público: PENDIENTE

Git: crear rama `feature/backend-productos`, hacer commits del backend y los cambios del frontend, y realizar un **merge real** a `main` (idealmente mediante Pull Request). El workflow `.github/workflows/docker-build.yml` construye la imagen Docker en cada push a `main`. Verificar la ejecución en la pestaña Actions.

Kanban: usar al menos cinco tareas y tres estados: Pendiente, En progreso, Finalizada. El tablero tiene que ser público y estar accesible mediante su enlace.

## Entrega

Cuando los despliegues y las evidencias sean reales, reemplazar todos los `PENDIENTE` de este README. Comprimir frontend, backend, `.github`, `.gitignore` y README como `TP2-Galliussi.zip`, sin dependencias ni `dist`.
