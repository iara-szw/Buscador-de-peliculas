import P from './P'
import './MovieDetail.css'
function MovieDetail({movie}){
    return (
        <>
        <div className='detalles'>
            <h2 >{movie.Title}</h2>

             <img src={movie.Poster !== "N/A" ? movie.Poster : "/noencontrado.png"} alt="Poster"/>
            <P nombre="Año" contenido={movie.Year}></P>
            <P nombre="Género" contenido={movie.Genre}></P>
            <P nombre="Clasificación" contenido={movie.Rated}></P>
            <P nombre="Director" contenido={movie.Director}></P>
            <P nombre="Actores principales" contenido={movie.Actors}></P>
            <P nombre="Sinopsis (en ingles)" contenido={movie.Plot}></P>
            <P nombre="Duración" contenido={movie.Runtime}></P>
            <P nombre="Idiomas" contenido={movie.Language}></P>
            <P nombre="País de origen" contenido={movie.Country}></P>
            <P nombre="Puntaje IMDb" contenido={movie.imdbRating}></P>
        </div>
        </>
    )
}
export default MovieDetail