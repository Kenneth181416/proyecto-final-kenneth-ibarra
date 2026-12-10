import { useState } from "react";
import { usePortfolio } from "../context/PortfolioContext";
import ProjectCard from "../components/ProjectCard";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";
import Sidebar from "../components/Sidebar";

const PER_PAGE = 10; // proyectos por página

export default function Projects() {
  // useContext (a través de nuestro hook): datos compartidos
  const { projects, loading, error, selectedProject, selectProject, closeSidebar } = usePortfolio();

  // useState: filtros aplicados y página actual
  const [filters, setFilters] = useState({ categoria: "", texto: "" });
  const [page, setPage] = useState(1);

  // Lista de categorías sin repetir, para el selector
  const categorias = [...new Set(projects.map((p) => p.categoria))];

  // Filtrado: combina el selector y la búsqueda por título
  const filtered = projects.filter((p) => {
    const okCategoria = filters.categoria === "" || p.categoria === filters.categoria;
    const okTexto = p.titulo.toLowerCase().includes(filters.texto.toLowerCase().trim());
    return okCategoria && okTexto;
  });

  // Paginación: corta el arreglo según la página actual
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const start = (page - 1) * PER_PAGE;
  const visible = filtered.slice(start, start + PER_PAGE);

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    setPage(1); // al filtrar, vuelve a la primera página
  };

  const handleClear = () => {
    setFilters({ categoria: "", texto: "" });
    setPage(1);
  };

  const handlePageChange = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="section container">
      <h2>Proyectos</h2>
      <p className="section-sub">Mis trabajos y prácticas. Pulsa "Ver detalle" para conocer más.</p>

      {loading && <p className="state-msg">Cargando proyectos...</p>}
      {error && <p className="state-msg error">{error}</p>}

      {!loading && !error && (
        <>
          <Filters categorias={categorias} onFilter={handleFilter} onClear={handleClear} />

          <p className="result-count">
            Mostrando {visible.length} de {filtered.length} proyectos
          </p>

          {visible.length === 0 ? (
            <p className="state-msg">No hay proyectos con esos filtros. Pulsa "Limpiar filtros" para ver todos.</p>
          ) : (
            <div className="projects-grid">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} onSelect={selectProject} />
              ))}
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
        </>
      )}

      <Sidebar project={selectedProject} onClose={closeSidebar} />
    </main>
  );
}