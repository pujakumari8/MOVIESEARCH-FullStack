import { useEffect, useState } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/favorites")
      .then((res) => res.json())
      .then((data) => setFavorites(data));
  }, []);

  return (
    <div>
      <h1>My Favorites</h1>

      {favorites.map((movie) => (
        <div key={movie._id}>
          <img src={movie.poster} width="100" />
          <h3>{movie.title}</h3>
          <p>{movie.year}</p>
        </div>
      ))}
    </div>
  );
}

export default Favorites;