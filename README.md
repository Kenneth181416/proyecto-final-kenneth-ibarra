# Portafolio Personal – Proyecto Final: Interfaces en React

Portafolio web interactivo desarrollado en **React** como proyecto final de la asignatura **Interfaces en React** en la **Institución Universitaria Antonio José Camacho**.

**Autor:** Kenneth Ibarra Velasco  
**Programa:** Tecnología en Sistemas de Información  
**Ubicación:** Santiago de Cali, Colombia  
**Repositorio:** [proyecto-final-kenneth-ibarra](https://github.com/Kenneth181416/proyecto-final-kenneth-ibarra)

---

## Tecnologías utilizadas

- **React 19** (`useState`, `useEffect`, `useContext`, componentes funcionales y props)
- **React Router DOM 7** (navegación entre vistas sin recarga)
- **Vite 8** (entorno de desarrollo y empaquetado)
- **CSS3** (diseño responsive con Grid/Flexbox y modo claro/oscuro con variables CSS)
- **Oxlint** (verificación de calidad de código)

---

## Módulos y funcionamiento del proyecto

La aplicación está organizada en 5 vistas principales conectadas mediante una barra de navegación fija (`Navbar.jsx`) con selector de tema claro/oscuro persistente en `localStorage`, y un pie de página global (`Footer.jsx`).

### 1. Inicio – Presentación y Biografía (`/`)
- **Archivo:** `pages/Home.jsx`
- **Funcionamiento:** Muestra un banner principal con foto, presentación profesional y dos botones de *Call to Action* hacia **Proyectos** y **Contacto**. Incluye tarjetas con la biografía del autor (formación, experiencia en tecnología, servicio al cliente, herramientas, idiomas y objetivos) y enlaces a redes sociales.

### 2. Proyectos (`/proyectos`)
- **Archivos:** `pages/Projects.jsx`, `components/Filters.jsx`, `components/ProjectCard.jsx`, `components/Pagination.jsx`, `components/Sidebar.jsx`
- **Funcionamiento:**
  - Carga los proyectos de forma asíncrona simulando una petición con **Promesas** (`services/api.js`) y estado global con **Context API** (`context/PortfolioContext.jsx`).
  - **Filtros:** permite filtrar por categoría (selector) y por estado o búsqueda libre, con botones de **Filtrar** y **Limpiar filtros**.
  - **Paginación:** muestra **10 proyectos por página** con controles de navegación.
  - **Detalle en Sidebar:** cada tarjeta muestra 5 atributos obligatorios y un botón para abrir un panel lateral (`Sidebar.jsx`) con los **8 atributos completos** del proyecto seleccionado.

### 3. Stack tecnológico y estudios (`/stack`)
- **Archivo:** `pages/Stack.jsx` y `data/stack.js`
- **Funcionamiento:**
  - Tarjetas del stack tecnológico con logotipos y descripciones (`HTML5`, `CSS3`, `JavaScript`, `React`, `Java`, `SQL Server`, `Git y GitHub`).
  - Listado de herramientas de Inteligencia Artificial utilizadas (`ChatGPT`, `Claude`).
  - **Timeline** vertical con 3 experiencias laborales.
  - Sección de estudios y certificaciones con badges de estado (`En curso` / `Finalizado`).

### 4. Contacto y Testimonios (`/contacto`)
- **Archivo:** `pages/Contact.jsx` y `data/profile.js`
- **Funcionamiento:**
  - Formulario de contacto controlado con `useState` y validaciones en tiempo real y al enviar:
    - **Nombre** y **Apellidos:** obligatorios, solo letras (incluyendo tildes y `ñ`) y máximo 20 caracteres.
    - **Correo electrónico:** obligatorio y validado con formato válido.
    - **Teléfono:** obligatorio, solo acepta números.
    - **Descripción del proyecto:** campo obligatorio.
  - Al enviar correctamente, muestra un **mensaje de agradecimiento** personalizado.
  - Incluye una sección con **5 testimonios** reales de colegas y compañeros.

### 5. Propuesta de valor (`/propuesta`)
- **Archivo:** `pages/ValueProposal.jsx`
- **Funcionamiento:**
  - Presenta en dos secciones el diferencial profesional del autor (enfoque en el usuario, base web + SQL y documentación) y su flujo de trabajo en 4 pasos, junto con enlaces directos a proyectos y contacto.

---

## Estructura del código (`src/`)

```text
src/
├── components/       # Navbar, Footer, Filters, Pagination, ProjectCard, Sidebar
├── context/          # PortfolioContext.jsx (estado global con useContext)
├── data/             # profile.js, projects.js, stack.js
├── pages/            # Home.jsx, Projects.jsx, Stack.jsx, Contact.jsx, ValueProposal.jsx
├── services/         # api.js (simulación asíncrona con Promesas)
├── utils/            # format.js (utilidades de formato)
├── App.jsx           # Definición de rutas con react-router-dom
├── index.css         # Estilos globales y temas claro/oscuro
└── main.jsx          # Punto de entrada de React
```

---

## Cómo ejecutar el proyecto localmente

1. Clonar el repositorio e instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Generar la versión de producción:
   ```bash
   npm run build
   ```
4. Ejecutar el linter:
   ```bash
   npm run lint
   ```
