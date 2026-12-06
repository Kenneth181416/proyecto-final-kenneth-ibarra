import { projects } from "../data/projects";

// Simula una petición a un servidor: devuelve una Promesa
export function getProjects() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (projects && projects.length > 0) {
        resolve(projects);
      } else {
        reject(new Error("No se pudieron cargar los proyectos"));
      }
    }, 800);
  });
}
