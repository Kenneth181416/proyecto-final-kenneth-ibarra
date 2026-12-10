import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function Home() {
  return (
    <main>
      {/* Banner de presentación */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <p className="hero-tag">Hola, soy</p>
            <h1>{profile.nombre}</h1>
            <h2>{profile.titulo}</h2>
            <p className="hero-desc">{profile.descripcion}</p>

            <div className="hero-buttons">
              <Link to="/proyectos" className="btn btn-primary">Ver proyectos</Link>
              <Link to="/contacto" className="btn btn-outline">Contáctame</Link>
            </div>
          </div>

          <img className="hero-photo" src={profile.foto} alt={`Foto de ${profile.nombre}`} />
        </div>
      </section>

      {/* Biografía */}
      <section className="section container">
        <h2>Biografía</h2>
        <p className="section-sub">Quién soy, qué he hecho y cómo trabajo</p>
        <div className="grid">
          {profile.biografia.map((item) => (
            <article className="card" key={item.titulo}>
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Redes sociales */}
      <section className="section container">
        <h2>Redes sociales</h2>
        <p className="section-sub">Escríbeme o sígueme en estas plataformas</p>
        <div className="social-list">
          {profile.redes.map((red) => (
            <a key={red.nombre} className="social-link" href={red.url} target="_blank" rel="noreferrer">
              {red.nombre}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
