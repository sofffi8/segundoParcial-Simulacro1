import { useState, useEffect } from 'react';
import api from './api/axios.js';
import GameList from './components/GameList';
import GameDetail from './components/GameDetail';

function App() {
  const [videojuegos, setVideojuegos] = useState([]);
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarJuegos = async () => {
      try {
        const respuesta = await api.get('/videojuegos');
        if (respuesta.data.estado) {
          setVideojuegos(respuesta.data.data);
        }
      } catch (err) {
        console.error("Error al conectar con la API:", err);
        setError("No se pudo conectar con el servidor. ¿Está la API encendida?");
      } finally {
        setCargando(false);
      }
    };
    cargarJuegos();
  }, []);

  // 🔍 Buscar el detalle al hacer clic en un item
  const handleSeleccionarJuego = async (id) => {
    try {
      const respuesta = await api.get(`/videojuegos/${id}`);
      if (respuesta.data.estado) {
        setJuegoSeleccionado(respuesta.data.data);
      }
    } catch (err) {
      console.error("Error al traer el detalle:", err);
      alert("Error al cargar la información del videojuego.");
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>🎮 Simulador de Tienda de Videojuegos</h1>
      <hr />
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>⚠️ {error}</p>}

      {cargando ? (
        <p>Cargando catálogo...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '20px' }}>
          <GameList juegos={videojuegos} onSelectJuego={handleSeleccionarJuego} />
          <div>
            <h2>🔍 Vista de Detalle</h2>
            <GameDetail juego={juegoSeleccionado} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;