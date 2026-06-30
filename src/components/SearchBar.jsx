function SearchBar({ onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    const query = e.target.search.value
    if (query.trim() !== '') {
      onSearch(query)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex justify-center mt-8 px-4">
      <input
        type="text"
        name="search"
        placeholder="Busca una canción, artista o álbum..."
        className="w-full max-w-md px-4 py-2 rounded-l-lg text-black focus:outline-none"
      />
      <button
        type="submit"
        className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-r-lg font-semibold"
      >
        Buscar
      </button>
    </form>
  )
}

export default SearchBar