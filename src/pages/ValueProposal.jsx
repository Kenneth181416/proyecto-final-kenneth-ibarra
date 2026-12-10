import { Link } from "react-router-dom";

const pilares = [
  {
    id: 1,
    titulo: "Código pensado para personas reales",
    texto:
      "Mi experiencia en atención al cliente me enseñó a escuchar, comunicarme con claridad y resolver problemas bajo presión. Aplico eso al desarrollo para crear interfaces claras y útiles.",
  },
  {
    id: 2,
    titulo: "Desarrollo web y manejo de datos",
    texto:
      "Combino el desarrollo frontend con HTML, CSS, JavaScript y React junto con conocimientos en Java y consultas SQL en SQL Server (SSMS) para construir soluciones completas.",
  },
  {
    id: 3,
    titulo: "Orden, documentación y trabajo en equipo",
    texto:
      "En Matrix CPM Solutions aprendí la importancia de mantener documentación técnica al día, detectar errores a tiempo y colaborar con otros desarrolladores usando Scrum y Git.",
  },
];

const proceso = [
  {
    paso: "01",
    titulo: "Entender la necesidad",
    texto: "Analizo qué problema se quiere resolver y quién va a usar la aplicación.",
  },
  {
    paso: "02",
    titulo: "Estructurar la solución",
    texto: "Organizo componentes, datos y validaciones antes de escribir código complejo.",
  },
  {
    paso: "03",
    titulo: "Desarrollar y probar",
    texto: "Construyo la interfaz paso a paso, verificando que sea responsive y sin errores.",
  },
  {
    paso: "04",
    titulo: "Documentar y mejorar",
    texto: "Dejo el código claro, versionado en GitHub y listo para futuras mejoras.",
  },
];

export default function ValueProposal() {
  return (
    <main className="section container">
      {/* Título de la página */}
      <h2>Propuesta de valor</h2>
      <p className="section-sub">
        Lo que aporto a un equipo de desarrollo y cómo transformo ideas en interfaces funcionales.
      </p>

      {/* Sección principal abierta */}
      <section className="stack-block">
        <div className="card value-banner">
          <span className="badge estado-practica">Mi diferencial</span>
          <h3>Tecnología con criterio práctico y enfoque en el usuario</h3>
          <p>
            No solo escribo código: busco entender el objetivo del negocio, cuidar la experiencia de
            quien usa la herramienta y mantener todo bien documentado para que el equipo avance sin
            fricciones.
          </p>
        </div>

        <div className="grid value-pillars">
          {pilares.map((pilar) => (
            <article className="card" key={pilar.id}>
              <h3>{pilar.titulo}</h3>
              <p>{pilar.texto}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Sección secundaria abierta */}
      <section className="stack-block">
        <h3 className="stack-heading">¿Cómo trabajo cada proyecto?</h3>
        <p className="section-sub">
          Un flujo simple y ordenado para entregar soluciones confiables.
        </p>

        <div className="process-grid">
          {proceso.map((item) => (
            <article className="card process-card" key={item.paso}>
              <span className="process-step">{item.paso}</span>
              <h4>{item.titulo}</h4>
              <p>{item.texto}</p>
            </article>
          ))}
        </div>

        <div className="value-cta">
          <Link to="/proyectos" className="btn btn-primary">
            Ver mis proyectos
          </Link>
          <Link to="/contacto" className="btn btn-outline">
            Trabajemos juntos
          </Link>
        </div>
      </section>
    </main>
  );
}
