import { useState } from 'react'
import SearchBar from './components/SearchBar'
import Player from './components/Player'

function App() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedSong, setSelectedSong] = useState(null)

  const handleSearch = async (query) => {
    setLoading(true)
    try {
      const response = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=12`
      )
      const data = await response.json()
      setResults(data.results)
    } catch (error) {
      console.error('Error buscando música:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-24">
      <h1 className="text-4xl text-center pt-10 font-bold">🎵 MusicSearch</h1>
      <SearchBar onSearch={handleSearch} />

      {loading && (
        <p className="text-center mt-8 text-gray-400">Buscando...</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-6 max-w-5xl mx-auto">
        {results.map((song) => (
          <div
            key={song.trackId}
            onClick={() => {
  if (song.previewUrl) {
    setSelectedSong(song)
  } else {
    alert('Esta canción no tiene vista previa disponible')
  }
}}
            className="bg-gray-800 rounded-lg p-4 cursor-pointer hover:bg-gray-700 transition"
          >
            <img src={song.artworkUrl100} alt={song.trackName} className="rounded-md w-full" />
            <h3 className="font-semibold mt-2 truncate">{song.trackName}</h3>
            <p className="text-gray-400 text-sm truncate">{song.artistName}</p>
          </div>
        ))}
      </div>

      <Player song={selectedSong} onClose={() => setSelectedSong(null)} />
    </div>
  )
}

export default App