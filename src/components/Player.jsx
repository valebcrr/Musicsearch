function Player({ song, onClose }) {
  if (!song) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img src={song.artworkUrl100} alt={song.trackName} className="w-12 h-12 rounded-md" />
        <div>
          <p className="font-semibold">{song.trackName}</p>
          <p className="text-gray-400 text-sm">{song.artistName}</p>
        </div>
      </div>

      <audio controls autoPlay src={song.previewUrl} className="mx-4">
        Tu navegador no soporta audio.
      </audio>

      <button onClick={onClose} className="text-gray-400 hover:text-white text-xl px-2">
        ✕
      </button>
    </div>
  )
}

export default Player