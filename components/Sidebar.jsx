import { useEffect } from "react";
import { formatDate, estadoClass } from "../utils/format";

// Props: project (proyecto seleccionado) y onClose (cierra el sidebar)
export default function Sidebar({ project, onClose }) {
  // useEffect: al abrir el sidebar escucha la tecla Escape; al cerrarlo, deja de escucharla
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey); // limpieza
  }, [onClose]);

  if (!project) return null;

  return (
    <>
      <div className="overlay" onClick={onClose}></div>

      <aside className="sidebar" aria-label="Detalle del proyecto">
        <button className="sidebar-close" onClick={onClose} aria-label="Cerrar detalle">
          ✕
        </button>

        <img src={project.imagen} alt={project.titulo} />
        <h3>{project.titulo}</h3>

        <dl className="detail-list">
          <dt>Categoría</dt>
          <dd>{project.categoria}</dd>

          <dt>Fecha</dt>
          <dd>{formatDate(project.fecha)}</dd>

          <dt>Estado</dt>
          <dd><span className={`badge ${estadoClass(project.estado)}`}>{project.estado}</span></dd>

          <dt>Descripción</dt>
          <dd>{project.descripcion}</dd>

          <dt>Tecnologías</dt>
          <dd className="chips">
            {project.tecnologias.split(", ").map((tec) => (
              <span key={tec} className="chip">{tec}</span>
            ))}
          </dd>

          <dt>Enlace</dt>
          <dd>
            <a href={project.enlace} target="_blank" rel="noreferrer" className="detail-link">
              Ver en GitHub
            </a>
          </dd>
        </dl>
      </aside>
    </>
  );
}