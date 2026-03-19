// Recebemos o objeto "filme" como uma Prop
export function MovieCard({ filme }) {
  return (
    <div className="card" style={cardStyle}>
      {/* Se o filme não tiver foto, usamos uma imagem padrão */}
      <img 
        src={filme.Poster === 'N/A' ? 'https://via.placeholder.com' : filme.Poster} 
        alt={filme.Title} 
        style={{ width: '100%', borderRadius: '8px' }}
      />
      <div style={{ padding: '10px' }}>
        <h3 style={{ fontSize: '1.1rem', margin: '5px 0' }}>{filme.Title}</h3>
        <p style={{ color: '#666' }}>{filme.Year}</p>
      </div>
    </div>
  )
}

// Um estilo básico só para não ficar bagunçado
const cardStyle = {
  width: '200px',
  border: '1px solid #ddd',
  borderRadius: '8px',
  overflow: 'hidden',
  textAlign: 'center',
  backgroundColor: '#fff'
}
