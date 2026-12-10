import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  // useState: guarda el tema actual ("dark" o "light")
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  // useEffect: cada vez que cambia el tema, lo aplica a la página y lo guarda
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Evento: alterna entre claro y oscuro
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="logo">
          Kenneth<span>.dev</span>
        </NavLink>

        <nav>
          <ul className="nav-links">
            <li><NavLink to="/" end>Inicio</NavLink></li>
            <li><NavLink to="/proyectos">Proyectos</NavLink></li>
            <li><NavLink to="/stack">Stack y estudios</NavLink></li>
            <li><NavLink to="/contacto">Contacto</NavLink></li>
            <li><NavLink to="/propuesta">Propuesta de valor</NavLink></li>
            <li>
              <button className="theme-btn" onClick={toggleTheme} title="Cambiar tema">
                {theme === "dark" ? "☀️" : "🌙"}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
