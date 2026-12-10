import { createContext, useContext, useEffect, useState } from "react";
import { getProjects } from "../services/api";

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  // Se ejecuta una sola vez cuando el componente se monta
  useEffect(() => {
    getProjects()
      .then((data) => setProjects(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const value = {
    projects,
    loading,
    error,
    selectedProject,
    selectProject: (project) => setSelectedProject(project),
    closeSidebar: () => setSelectedProject(null),
  };

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

// Hook personalizado para usar el contexto más fácil
export function usePortfolio() {
  return useContext(PortfolioContext);
}
