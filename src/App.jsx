import { useState,useEffect } from "react";
import SearchBar from './componentes/SearchBar';
import MovieList from './componentes/MovieList';
import MovieDetail from'./componentes/MovieDetail';
import Loader from  './componentes/Loader';
import ErrorMessage from './componentes/ErrorMessage';
import { OMDBSearchByPage, OMDBGetByImdbID } from './componentes/ombd_wrapper';
import './App.css'
function App() {
  const [peliculas, setPeliculas] = useState([]);
  const [pelicula, setPelicula] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (query) => {
    setLoading(true);
    setError("");
    setPelicula(null);
    setPeliculas([]);

    const resultado = await OMDBSearchByPage(query);
    setLoading(false);

    if (!resultado.respuesta) {
      setError("No se encontraron resultados.");
    } else {
      setPeliculas(resultado.datos);
    }
  };

  const handleSelect = async (imdbID) => {
    setLoading(true);
    setError("");
    setPelicula(null);

    const resultado = await OMDBGetByImdbID(imdbID);
    setLoading(false);

    if (!resultado.respuesta) {
      setError("No se pudo cargar el detalle.");
    } else {
      setPelicula(resultado.datos);
    }
  };

  return (
    <>
     <header className="app-header">
        <h1 className="app-title">CINE<span>SCOPE</span></h1>
        <p className="app-subtitle">Explorá películas y series</p>
      </header>
      <SearchBar onSearch={handleSearch} />
      {loading && <Loader />}
      {error && <ErrorMessage mensaje={error} />}
      {pelicula ? (
        <>
          <button className="btn" onClick={() => setPelicula(null)}>
            ← Volver
          </button>
          <MovieDetail movie={pelicula} />
        </>
      ) : (
        <MovieList movies={peliculas} onSelect={handleSelect} />
      )}
    </>
  );
}

export default App;