const Videojuego = require('../models/videojuegos.model.js');

const obtenerTodos = async (req, res) => {
  try {
    const juegos = await Videojuego.findAll();
    
    res.status(200).json({
      estado: true,
      data: juegos
    });
  } catch (error) {
    console.log('Error al obtener videojuegos:', error);
    res.status(500).json({
      estado: false,
      mensaje: 'Error al obtener los videojuegos'
    });
  }
};

const obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params; 
    const juego = await Videojuego.findByPk(id);

    if (!juego) {
      return res.status(404).json({
        estado: false,
        mensaje: 'Videojuego no encontrado'
      });
    }

    res.status(200).json({
      estado: true,
      data: juego
    });
  } catch (error) {
    console.log('Error al obtener juego por ID:', error);
    res.status(500).json({
      estado: false,
      mensaje: 'Error al obtener el videojuego'
    });
  }
};

module.exports = {
  obtenerTodos,
  obtenerPorId
};