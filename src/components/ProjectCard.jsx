import { formatDate, estadoClass } from "../utils/format";

// Props: project (el objeto del proyecto) y onSelect (función que se ejecuta al pulsar el botón)
export default function ProjectCard({ project, onSelect }) {
  return (
    <article className="project-card">
      <img src={project.imagen} alt={project.titulo} loading="lazy" />
      <div className="project-body">
        <span className="project-cat">{project.categoria}</span>
        <h3>{project.titulo}</h3>
        <p className="project-date">{formatDate(project.fecha)}</p>
        <span className={`badge ${estadoClass(project.estado)}`}>{project.estado}</span>
        <button className="btn btn-primary btn-sm" onClick={() => onSelect(project)}>
          Ver detalle
        </button>
      </div>
    </article>
  );
}