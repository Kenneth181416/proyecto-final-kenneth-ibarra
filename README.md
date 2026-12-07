# Portafolio Personal – Proyecto Final: Interfaces en React

Aplicación web desarrollada en **React** como proyecto final de la asignatura **Interfaces en React** en la **Institución Universitaria Antonio José Camacho**. El sistema funciona como un portafolio profesional interactivo que presenta la trayectoria, proyectos, stack tecnológico, formación académica, formulario de contacto con validaciones, testimonios y propuesta de valor del autor.

- **Autor:** Kenneth Ibarra Velasco
- **Programa:** Tecnología en Sistemas de Información
- **Ubicación:** Santiago de Cali, Colombia
- **Repositorio:** [proyecto-final-kenneth-ibarra](https://github.com/Kenneth181416/proyecto-final-kenneth-ibarra)

---

## Tecnologías y conceptos aplicados

### Stack técnico
- **React 19:** creación de componentes funcionales reutilizables, manejo de `props` y ciclo de vida.
- **Hooks de React:**
  - `useState` para estado local de filtros, paginación, formularios, validaciones y selector de tema.
  - `useEffect` para carga inicial de datos y persistencia del tema en `localStorage`.
  - `useContext` para gestión de estado global mediante `PortfolioContext.jsx`.
- **React Router DOM 7:** enrutamiento SPA entre las 5 vistas del sistema sin recarga de página.
- **JavaScript (ES6+):** funciones puras, manipulación de arreglos y objetos (`map`, `filter`, `slice`, `Set`), gestión de eventos y procesos asíncronos con **Promesas** (`services/api.js`).
- **Vite 8:** servidor de desarrollo rápido y empaquetado de producción.
- **CSS3:** variables CSS para modo oscuro/claro, diseño responsive con CSS Grid y Flexbox.
- **Oxlint:** análisis estático para mantener la calidad del código.

---

## Descripción de todas las vistas y listado de requerimientos

### 1. Vista de Presentación y Biografía (`/`)
- **Archivo principal:** `pages/Home.jsx`
- **Descripción:** Es la página de bienvenida del portafolio. Presenta el perfil profesional del autor, su historia académica y laboral en tarjetas y los enlaces directos a sus redes sociales.
- **Requerimientos cumplidos:**
  - [x] Header y barra de navegación (`Navbar.jsx`) con acceso a todas las vistas.
  - [x] Banner de presentación con imagen representativa del perfil (`/foto.png`), nombre, título y descripción.
  - [x] 2 botones de *Call to Action* (*Ver proyectos* y *Contáctame*).
  - [x] Sección de biografía con 6 elementos (supera el mínimo de 3): formación, experiencia en tecnología, servicio al cliente, herramientas y habilidades, idiomas y objetivos.
  - [x] Sección de redes sociales con 4 plataformas (supera el mínimo de 2): LinkedIn, GitHub, Instagram y Correo.
  - [x] Footer con información de resumen, contacto, navegación y redes.

### 2. Vista de Proyectos (`/proyectos`)
- **Archivos:** `pages/Projects.jsx`, `components/Filters.jsx`, `components/ProjectCard.jsx`, `components/Pagination.jsx`, `components/Sidebar.jsx`
- **Descripción:** Catálogo interactivo de proyectos cargados de forma asíncrona mediante Promesas, con herramientas de filtrado, paginación y un panel lateral para consultar el detalle completo de cada proyecto.
- **Requerimientos cumplidos:**
  - [x] Carga inicial de **10 proyectos por página** con paginación funcional (`Pagination.jsx`).
  - [x] Visualización en tarjetas (`ProjectCard.jsx`) mostrando los **5 atributos obligatorios** por elemento.
  - [x] Botón de acción *Ver detalle* en cada tarjeta para abrir el **Sidebar** lateral (`Sidebar.jsx`).
  - [x] Panel de detalle en Sidebar con los **8 atributos completos** del proyecto seleccionado.
  - [x] Sección superior de filtros (`Filters.jsx`) con **2 atributos**: un selector por categoría y un filtro de búsqueda libre por título.
  - [x] Botones funcionales de **Filtrar** y **Limpiar filtros**.

### 3. Vista de Stack Tecnológico y Estudios (`/stack`)
- **Archivos:** `pages/Stack.jsx`, `data/stack.js`
- **Descripción:** Presenta las herramientas técnicas que domina el autor, las herramientas de inteligencia artificial que utiliza en su flujo de trabajo, su experiencia laboral en formato línea de tiempo y su formación académica.
- **Requerimientos cumplidos:**
  - [x] Sección de stack tecnológico con **7 tarjetas con imágenes y descripción** (supera el mínimo de 3): HTML5, CSS3, JavaScript, React, Java, SQL Server (SSMS) y Git/GitHub.
  - [x] Listado de **2 herramientas de IA** utilizadas: ChatGPT y Claude.
  - [x] **Timeline** vertical con **3 experiencias laborales** (Matrix CPM Solutions, sector gastronómico y proyectos académicos).
  - [x] Sección adicional de **estudios y certificaciones** con badges de estado (*En curso* / *Finalizado*).

### 4. Vista de Formulario de Contacto y Testimonios (`/contacto`)
- **Archivos:** `pages/Contact.jsx`, `data/profile.js`
- **Descripción:** Permite a reclutadores, clientes o colegas enviar una solicitud de contacto o propuesta de proyecto con validación estricta en todos los campos, además de mostrar referencias reales.
- **Requerimientos cumplidos:**
  - [x] Formulario con los 5 campos obligatorios: **Nombre**, **Apellidos**, **Correo electrónico**, **Teléfono** y **Descripción del proyecto** (`textarea`).
  - [x] Validación en Nombre y Apellidos: solo permite letras (incluyendo tildes y `ñ`) con un **máximo de 20 caracteres**.
  - [x] Validación de correo electrónico para aceptar únicamente formatos válidos.
  - [x] Validación en Teléfono: solo permite el ingreso de **números**.
  - [x] Botón *Enviar email* y mensajes de error específicos por campo.
  - [x] **Mensaje de agradecimiento** personalizado al completar y enviar el formulario correctamente.
  - [x] Sección con **5 testimonios** de compañeros y colegas.

### 5. Vista de Propuesta de Valor (`/propuesta`)
- **Archivo:** `pages/ValueProposal.jsx`
- **Descripción:** Espacio abierto que expone el diferencial profesional del autor y su metodología de trabajo para aportar valor en equipos de desarrollo.
- **Requerimientos cumplidos:**
  - [x] Título de la página y subtítulo descriptivo.
  - [x] **Sección principal abierta:** diferencial profesional centrado en el usuario, desarrollo web, manejo de datos SQL y documentación técnica.
  - [x] **Sección secundaria abierta:** proceso de trabajo en 4 pasos (*Entender, Estructurar, Desarrollar, Documentar*) y botones de acción hacia Proyectos y Contacto.
  - [x] Footer global visible al final de la vista.

---

## Características de las partes del sistema

| Parte del sistema | Archivo(s) | Función y características principales |
| :--- | :--- | :--- |
| **Barra de navegación y Tema** | `components/Navbar.jsx` | Menú fijo (`sticky`), enlace activo resaltado con `NavLink` y botón para alternar entre modo oscuro y claro con persistencia en `localStorage`. |
| **Estado Global** | `context/PortfolioContext.jsx` | Centraliza la lista de proyectos, estados de carga/error y el proyecto seleccionado para el Sidebar usando `createContext` y `useContext`. |
| **Servicio Asíncrono** | `services/api.js` | Simula la obtención de datos desde un servidor devolviendo una `Promise` con retardo controlado y manejo de errores. |
| **Filtros y Paginación** | `components/Filters.jsx`, `components/Pagination.jsx` | Controlan el filtrado combinado (categoría + texto) y dividen los resultados en páginas de 10 elementos. |
| **Sidebar de Detalle** | `components/Sidebar.jsx` | Panel lateral deslizante con fondo oscuro (`overlay`) y botón de cierre que muestra los 8 atributos del proyecto. |
| **Pie de página** | `components/Footer.jsx` | Resumen profesional, datos de contacto, enlaces rápidos de navegación y redes sociales. |
| **Datos Estructurados** | `data/profile.js`, `data/projects.js`, `data/stack.js` | Arreglos y objetos que separan los datos de la interfaz para facilitar su mantenimiento. |
| **Estilos y Responsividad** | `index.css` | Sistema de variables CSS para temas, animaciones suaves (respetando `prefers-reduced-motion`) y cuadrículas adaptables. |

---

## Estructura del proyecto

```text
Proyecto-Final/
├── public/                 # Recursos estáticos (foto.png, íconos y SVG de proyectos)
├── src/
│   ├── components/         # Navbar, Footer, Filters, Pagination, ProjectCard, Sidebar
│   ├── context/            # PortfolioContext.jsx
│   ├── data/               # profile.js, projects.js, stack.js
│   ├── pages/              # Home.jsx, Projects.jsx, Stack.jsx, Contact.jsx, ValueProposal.jsx
│   ├── services/           # api.js
│   ├── utils/              # format.js
│   ├── App.jsx             # Configuración de rutas con react-router-dom
│   ├── index.css           # Estilos globales y variables de tema
│   └── main.jsx            # Punto de entrada de React
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Procedimiento para colocar en funcionamiento el proyecto

### Prerrequisitos
- Tener instalado **Node.js** (versión 18 o superior) y **npm**.
- Tener instalado **Git** (opcional, para clonar el repositorio).

### Pasos de instalación y ejecución

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Kenneth181416/proyecto-final-kenneth-ibarra.git
   ```
2. **Entrar a la carpeta del proyecto e instalar las dependencias:**
   ```bash
   cd proyecto-final-kenneth-ibarra
   npm install
   ```
3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Luego abre en tu navegador la URL local que muestra Vite (por defecto `http://localhost:5173`).
4. **Verificar calidad de código (linter):**
   ```bash
   npm run lint
   ```
5. **Generar compilación para producción:**
   ```bash
   npm run build
   ```
   Esto generará los archivos optimizados en la carpeta `dist/`.
