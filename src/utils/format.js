// Convierte "2026-11-01" en "1 de noviembre de 2026"
export function formatDate(fecha) {
  return new Date(fecha + "T00:00:00").toLocaleDateString("es-CO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Convierte "Práctica" en "estado-practica" (clase CSS para el color de la etiqueta)
export function estadoClass(estado) {
  return (
    "estado-" +
    estado
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "-")
  );
}