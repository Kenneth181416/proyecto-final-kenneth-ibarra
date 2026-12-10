const icon = (name, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`;

export const tecnologias = [
  { id: 1, nombre: "HTML5", descripcion: "Estructura de páginas web.", imagen: icon("html5") },
  { id: 2, nombre: "CSS3", descripcion: "Estilos y diseño responsive.", imagen: icon("css3") },
  { id: 3, nombre: "JavaScript", descripcion: "Lógica e interactividad.", imagen: icon("javascript") },
  { id: 4, nombre: "React", descripcion: "Interfaces con componentes (en aprendizaje).", imagen: icon("react") },
  { id: 5, nombre: "Java", descripcion: "Programación orientada a objetos.", imagen: icon("java") },
  { id: 6, nombre: "SQL Server", descripcion: "Bases de datos relacionales con SSMS.", imagen: icon("microsoftsqlserver", "plain") },
  { id: 7, nombre: "Git y GitHub", descripcion: "Control de versiones.", imagen: icon("github") },
];

export const herramientasIA = [
  { id: 1, nombre: "ChatGPT", uso: "Resolver dudas, generar ideas y explicar conceptos." },
  { id: 2, nombre: "Claude", uso: "Guía de desarrollo, revisión de código y documentación." },
];

export const experiencias = [
  {
    id: 1,
    cargo: "Desarrollador Junior y Auxiliar de Datos",
    lugar: "Matrix CPM Solutions",
    periodo: "2025 – 2026",
    descripcion:
      "Implementé nuevas funcionalidades en aplicaciones web, elaboré consultas SQL en SSMS, mantuve la documentación técnica y apoyé la detección y solución de errores trabajando en equipo con otros desarrolladores.",
  },
  {
    id: 2,
    cargo: "Servicio al Cliente – Mesero",
    lugar: "Sector gastronómico",
    periodo: "2024",
    descripcion:
      "Atención directa al cliente y manejo de múltiples solicitudes en entornos de alta demanda.",
  },
  {
    id: 3,
    cargo: "Proyectos académicos",
    lugar: "IU Antonio José Camacho",
    periodo: "2023 – presente",
    descripcion:
      "Desarrollo de ejercicios y proyectos en programación, bases de datos y trabajo en equipo.",
  },
];

export const estudios = [
  { id: 1, titulo: "Tecnología en Sistemas de Información", lugar: "IU Antonio José Camacho", periodo: "2023 – presente", estado: "En curso" },
  { id: 2, titulo: "Inglés", lugar: "Learn English", periodo: "Actualidad", estado: "En curso" },
  { id: 3, titulo: "Inglés – Ciclo Intensivo Independent, Nivel B1", lugar: "Centro Cultural Colombo Americano, Cali", periodo: "2022", estado: "Finalizado" },
  { id: 4, titulo: "Bachiller Académico", lugar: "Colegio Parroquial San Juan Bautista", periodo: "2023", estado: "Finalizado" },
];
