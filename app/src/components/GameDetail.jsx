function GameDetail({ juego }) {
  if (!juego) {
    return <p style={{ color: '#666' }}>Selecciona un videojuego de la lista para ver su detalle técnico.</p>;
  }

  return (
    <div style={{ border: '2px solid #333', padding: '20px', borderRadius: '8px', background: '#fff' }}>
      <h2>{juego.titulo}</h2>
      <p><strong>ID:</strong> {juego.id}</p>
      <p><strong>Precio:</strong> ${juego.precio}</p>
      <p><strong>Plataforma:</strong> {juego.plataforma}</p>
      <p><strong>Stock:</strong> {juego.stock} unidades</p>
      <p><strong>Género:</strong> {juego.genero}</p>
      <p><strong>Descripción:</strong> {juego.descripcion || 'Sin descripción disponible.'}</p>
    </div>
  );
}

export default GameDetail;