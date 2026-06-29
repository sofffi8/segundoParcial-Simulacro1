function GameItem({ juego, onClick }) {
  return (
    <div 
      onClick={() => onClick(juego.id)}
      style={{ 
        border: '1px solid #ccc', 
        padding: '15px', 
        marginBottom: '10px', 
        cursor: 'pointer',
        borderRadius: '5px',
        background: '#f9f9f9'
      }}
    >
      <h3>{juego.titulo}</h3>
      <p>Precio: <strong>${juego.precio}</strong></p>
    </div>
  );
}

export default GameItem;