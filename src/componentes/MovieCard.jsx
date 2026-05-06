import P from './P'
import './MovieCard.css'

function MovieCard({ movie, onSelect }){
  const fallback = "/noencontrado.png";

  return (

    <div className="card" onClick={() => onSelect(movie.imdbID)}>
    <img  src={movie.Poster !== "N/A" ? movie.Poster : fallback} alt="Poster" onError={(e) => {e.target.onerror = null; e.target.src = fallback;}}/>
      <h3 id="titulo">{movie.Title || "N/A"}</h3>
      <P nombre="Año" contenido={movie.Year}></P>
      <P nombre="Tipo" contenido={movie.Type}></P>
    </div>
  );
};

export default MovieCard;