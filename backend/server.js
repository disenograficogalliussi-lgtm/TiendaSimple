import express from 'express';
import cors from 'cors';
import { productos } from './productos.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const allowedOrigin = process.env.FRONTEND_ORIGIN || '*';

app.use(cors({ origin: allowedOrigin }));

// Único endpoint de la API solicitado en el TP2.
app.get('/api/productos', (_req, res) => {
  res.json(productos);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API de TiendaSimple en el puerto ${PORT}`);
});

// TP2: verificacion de despliegue automatico
