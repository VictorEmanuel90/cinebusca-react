import { useState } from 'react'
import { MovieCard } from './MovieCard' // 1. Importa o componente novo

function App() {
  const [busca, setBusca] = useState('')
  const [filmes, setFilmes] = useState([])

  const buscarFilmes = async (e) => {
    e.preventDefault()
    const apiKey = '26d81e4b'
    const response = await fetch(`https://www.omdbapi.com?apikey=${apiKey}&s=${busca}`)
    const data = await response.json()
    if (data.Search) setFilmes(data.Search)
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>CineBusca</h1>
      
      <form onSubmit={buscarFilmes}>
        <input 
          value={busca} 
          onChange={(e) => setBusca(e.target.value)} 
          placeholder="Busque um filme..."
        />
        <button type="submit">Buscar</button>
      </form>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
        {/* 2. Em vez de escrever o HTML aqui, usamos o MovieCard */}
        {filmes.map((item) => (
          <MovieCard key={item.imdbID} filme={item} />
        ))}
      </div>
    </div>
  )
}

export default App
