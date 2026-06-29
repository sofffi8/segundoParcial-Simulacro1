const express = require('express');
const cors = require('cors');
const videojuegosRoutes = require('./routes/videojuegosRoutes.js');

const app = express();

app.use(express.json());
app.use(cors());

app.use('/videojuegos', videojuegosRoutes);

app.get('/', (req, res) => {
  res.status(200).json({
    estado: true,
    mensaje: 'Servidor del simulacro corriendo impecable'
  });
});

module.exports = app;