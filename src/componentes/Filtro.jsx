import "./Filtro.css";

const Filtro = ({ onFilter }) => {
  return (
    <div className="filter-bar">
      <select onChange={(e) => onFilter(e.target.value)}>
        <option value="">Todos</option>
        <option value="movie">Películas</option>
        <option value="series">Series</option>
        <option value="episode">Episodios</option>
      </select>
    </div>
  );
};

export default Filtro;