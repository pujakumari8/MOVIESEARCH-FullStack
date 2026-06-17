function MovieCard({ movie }) {

const addFavorite = async () => {
  try {
    await fetch("http://localhost:5000/favorites", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        imdbID: movie.imdbID,
        title: movie.Title,
        poster: movie.Poster,
        year: movie.Year,
      }),
    });

    alert("Movie added to favorites");
  } catch (error) {
    console.log(error);
  }
};

return (
  <div className="movie-card">
    <img src={movie.Poster} alt={movie.Title} />

    <h3>{movie.Title}</h3>

    <button onClick={addFavorite}>
      ❤️ Favorite
    </button>
  </div>
);

  return (
    <div className="movie-card">
      <img src={movie.Poster} alt={movie.Title} />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
    </div>
  );
}

export default MovieCard;
