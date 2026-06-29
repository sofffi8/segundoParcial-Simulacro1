import GameItem from './GameItem';

function GameList({ juegos, onSelectJuego }) {
  return (
    <div>
      <h2>Catálogo Disponible</h2>
      {juegos.length === 0 ? (
        <p>No hay videojuegos disponibles en este momento.</p>
      ) : (
        juegos.map((juego) => (
          <GameItem 
            key={juego.id} 
            juego={juego} 
            onClick={onSelectJuego} 
          />
        ))
      )}
    </div>
  );
}

export default GameList;