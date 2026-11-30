import express from 'express';
import * as vehiculoController from './controllers/vehiculoController.js';

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json());
app.get('/vehiculos', vehiculoController.listar);
app.post('/vehiculos', vehiculoController.registrar);

app.use((error, req, res, next) => {
  console.error(error.message);
  res.status(error.status || 500).json({ error: error.status ? error.message : 'Ocurrió un error en el servidor.' });
});

app.listen(port, () => {
  console.log(`API lista en http://localhost:${port}`);
});
