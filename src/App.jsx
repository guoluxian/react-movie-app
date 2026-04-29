import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'

const API_KEY = '2b1a3fc3'

function Home() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const searchMovies = async () => {
    if (!query) return
    setLoading(true)
    const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`)
    const data = await res.json()
    setMovies(data.Search || [])
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold text-center mb-8">电影搜索</h1>

      <div className="flex gap-4 max-w-xl mx-auto mb-8">
        <input
          className="flex-1 p-3 rounded-lg bg-gray-700 outline-none"
          placeholder="搜索电影..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && searchMovies()}
        />
        <button
          className="bg-blue-500 hover:bg-blue-600 px-6 rounded-lg font-bold"
          onClick={searchMovies}
        >
          搜索
        </button>
      </div>

      {loading && <p className="text-center text-gray-400">加载中...</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {movies.map(movie => (
          <div
            key={movie.imdbID}
            className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition"
            onClick={() => navigate(`/movie/${movie.imdbID}`)}
          >
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
              alt={movie.Title}
              className="w-full"
            />
            <div className="p-3">
              <p className="font-bold text-sm">{movie.Title}</p>
              <p className="text-gray-400 text-sm">{movie.Year}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const navigate = useNavigate()

  useState(() => {
    fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)
      .then(res => res.json())
      .then(data => setMovie(data))
  }, [id])

  if (!movie) return <p className="text-white text-center p-8">加载中...</p>

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 max-w-3xl mx-auto">
      <button
        className="mb-6 text-blue-400 hover:text-blue-300"
        onClick={() => navigate(-1)}
      >
        ← 返回
      </button>
      <div className="flex gap-8">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
          alt={movie.Title}
          className="w-48 rounded-lg"
        />
        <div>
          <h1 className="text-3xl font-bold mb-2">{movie.Title}</h1>
          <p className="text-gray-400 mb-1">{movie.Year} · {movie.Genre}</p>
          <p className="text-yellow-400 mb-4">⭐ {movie.imdbRating}</p>
          <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App