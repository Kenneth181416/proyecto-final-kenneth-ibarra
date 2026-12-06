import { useState } from "react";

// Props: categorias (lista para el selector), onFilter y onClear (funciones del padre)
export default function Filters({ categorias, onFilter, onClear }) {
  // Estado local: lo que el usuario escribe/elige antes de pulsar "Filtrar"
  const [categoria, setCategoria] = useState("");
  const [texto, setTexto] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // evita que la página se recargue
    onFilter({ categoria, texto });
  };

  const handleClear = () => {
    setCategoria("");
    setTexto("");
    onClear();
  };

  return (
    <form className="filters" onSubmit={handleSubmit}>
      <div className="filter-field">
        <label htmlFor="categoria">Categoría</label>
        <select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Todas</option>
          {categorias.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="texto">Buscar por título</label>
        <input
          id="texto"
          type="text"
          placeholder="Ej: calculadora"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </div>

      <div className="filter-actions">
        <button type="submit" className="btn btn-primary btn-sm">Filtrar</button>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleClear}>
          Limpiar filtros
        </button>
      </div>
    </form>
  );
}