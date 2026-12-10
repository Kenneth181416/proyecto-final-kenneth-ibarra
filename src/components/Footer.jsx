import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>{profile.nombre}</h4>
            <p>{profile.titulo}</p>
            <p>{profile.ubicacion}</p>
          </div>

          <div>
            <h4>Contacto</h4>
            <p>{profile.correo}</p>
            <p>{profile.telefono}</p>
          </div>

          <div>
            <h4>Navegación</h4>
            <Link to="/proyectos">Proyectos</Link>
            <Link to="/stack">Stack y estudios</Link>
            <Link to="/contacto">Contacto</Link>
          </div>

          <div>
            <h4>Redes</h4>
            {profile.redes.map((red) => (
              <a key={red.nombre} href={red.url} target="_blank" rel="noreferrer">
                {red.nombre}
              </a>
            ))}
          </div>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} {profile.nombre}. Proyecto final – Interfaces en React.
        </p>
      </div>
    </footer>
  );
}
