// Props: page (página actual), totalPages y onChange (función para cambiar de página)
export default function Pagination({ page, totalPages, onChange }) {
  const numbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="pagination" aria-label="Paginación de proyectos">
      <button className="page-btn" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Anterior
      </button>

      {numbers.map((n) => (
        <button
          key={n}
          className={`page-btn ${n === page ? "active" : ""}`}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}

      <button className="page-btn" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Siguiente
      </button>
    </nav>
  );
}