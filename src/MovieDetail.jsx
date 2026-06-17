import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetail = async () => {
      const response = await fetch(`https://www.omdbapi.com/?apikey=d6cea5d7&i=${id}`);
      const data = await response.json();
      setMovie(data);
      setLoading(false);
    };
    fetchMovieDetail();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!movie) return <p>Movie not found</p>;

  return (
    <div className="movie-detail">
      <button onClick={() => navigate(-1)}>← Back</button>
      <div className="detail-content">
        <img src={movie.Poster} alt={movie.Title} width="300" />
        <div className="detail-info">
          <h1>{movie.Title}</h1>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>IMDb Rating:</strong> {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
