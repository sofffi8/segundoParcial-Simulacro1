require('dotenv').config();
const app = require('./src/app.js');
const sequelize = require('./src/config/database.js');

const PORT = process.env.PORT || 3000;

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log('Modelos de videojuegos sincronizados con MySQL con éxito.');
    
    app.listen(PORT, () => {
      console.log(`Servidor corriendo con éxito en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log('Error grave al sincronizar la base de datos:', error);
  });