import { useState,useEffect } from "react";
import SearchBar from './componentes/SearchBar';
import MovieList from './componentes/MovieList';
import MovieDetail from'./componentes/MovieDetail';
import Loader from  './componentes/Loader';
import ErrorMessage from './componentes/ErrorMessage';
import Filtro from './componentes/Filtro';
import { OMDBSearchByPage, OMDBGetByImdbID,OMDBSearchByType } from './componentes/ombd_wrapper';
import './App.css'


function App() {
  const [peliculas, setPeliculas] = useState([]);
  const [pelicula, setPelicula] = useState(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [tipo, setTipo] = useState("");

 useEffect(() => {
  if (!query) return;

  const buscar = async () => {
    setLoading(true);
    setError("");
    setPelicula(null);

    let resultado;

    if (tipo) {
      resultado = await OMDBSearchByType(query, tipo);
    } else {
      resultado = await OMDBSearchByPage(query);
    }

    setLoading(false);

    if (!resultado.respuesta) {
      setError("No se encontraron resultados.");
      setPeliculas([]);
    } else {
      setPeliculas(resultado.datos || []);
    }
  };

  buscar();
}, [query, tipo]);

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
        <h1 className="app-title">Buscador de peliculas</h1>
        <p className="app-subtitle">Busca películas y series</p>
      </header>

      <div className="Buscador">
      <SearchBar onSearch={setQuery} />
      <Filtro onFilter={setTipo} />
      </div>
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