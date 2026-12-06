import { tecnologias, herramientasIA, experiencias, estudios } from "../data/stack";

export default function Stack() {
  return (
    <main className="section container">
      {/* Título de la página */}
      <h2>Stack tecnológico y estudios</h2>
      <p className="section-sub">
        Tecnologías que manejo, herramientas de IA, experiencia laboral y formación académica.
      </p>

      {/* 1. Stack tecnológico */}
      <section className="stack-block">
        <h3 className="stack-heading">Tecnologías</h3>
        <div className="stack-grid">
          {tecnologias.map((tech) => (
            <article className="card stack-card" key={tech.id}>
              <img className="stack-icon" src={tech.imagen} alt={`Logo de ${tech.nombre}`} />
              <div>
                <h4>{tech.nombre}</h4>
                <p>{tech.descripcion}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Herramientas de IA */}
      <section className="stack-block">
        <h3 className="stack-heading">Herramientas de IA</h3>
        <div className="grid">
          {herramientasIA.map((tool) => (
            <article className="card" key={tool.id}>
              <span className="badge estado-practica">IA</span>
              <h4 className="ai-title">{tool.nombre}</h4>
              <p>{tool.uso}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Timeline de experiencia laboral */}
      <section className="stack-block">
        <h3 className="stack-heading">Experiencia laboral</h3>
        <div className="timeline">
          {experiencias.map((exp) => (
            <article className="timeline-item" key={exp.id}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="card timeline-card">
                <span className="timeline-date">{exp.periodo}</span>
                <h4>{exp.cargo}</h4>
                <p className="timeline-place">{exp.lugar}</p>
                <p>{exp.descripcion}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Estudios y formación */}
      <section className="stack-block">
        <h3 className="stack-heading">Estudios</h3>
        <div className="grid">
          {estudios.map((est) => (
            <article className="card" key={est.id}>
              <div className="study-header">
                <span className="timeline-date">{est.periodo}</span>
                <span
                  className={`badge ${est.estado === "Finalizado" ? "estado-terminado" : "estado-en-progreso"
                    }`}
                >
                  {est.estado}
                </span>
              </div>
              <h4 className="study-title">{est.titulo}</h4>
              <p>{est.lugar}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
