import {useState} from 'react';
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MovieCard from './MovieCard';
import MovieDetail from './MovieDetail';
import Favorites from "./Favorites";


function SearchPage() {
  const [search, setSearch] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchMovies = async () => {
    const response = await fetch(`https://www.omdbapi.com/?apikey=d6cea5d7&s=${search}`);
    const data = await response.json();
    console.log(data);
    
    if (data.Response === "False") {
      setError("Movies not found");
      setMovies([]);
      return;
    }
    
    setError("");
    setMovies(data.Search || []);
  }

  return (
    <div className="App">
      <h1>Movie Search App</h1>
      
      <Link to="/favorites" style={{textDecoration: 'none'}}>
        <button>My Favorites</button>
      </Link>

      <div className="search-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={searchMovies}>search</button>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="movies">
        {movies.map((movie) => (
          <Link key={movie.imdbID} to={`/movie/${movie.imdbID}`} style={{textDecoration: 'none'}}>
            <MovieCard movie={movie} />
          </Link>
        ))}
      </div>
    </div>
  );
}

function App()
{
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </Router>
  );
}

export default App;