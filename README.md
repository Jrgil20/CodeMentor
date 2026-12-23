# CodeMentor

Plataforma estática de tutorías y cursos de programación (foco en materias de la UCAB y fundamentos de desarrollo de software con IA).

[![CI](https://github.com/Jrgil20/CodeMentor/actions/workflows/ci.yml/badge.svg)](https://github.com/Jrgil20/CodeMentor/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/Jrgil20/CodeMentor/actions/workflows/deploy.yml/badge.svg)](https://github.com/Jrgil20/CodeMentor/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)

> **Estado del proyecto: etapa de tutorías finalizada (diciembre 2026).**
> Ya no se imparten tutorías personalizadas porque completé mi carga académica. El sitio permanece como archivo de recursos, proyectos y reseñas verificadas.
> Última actualización de la comunidad: **tuve 2 alumnos más de Bases de Datos, les fue muy bien; sus reseñas se publicarán pronto.**
> Únicos servicios vigentes: **talleres gratuitos para grupos** de *Programación Competitiva* y *Control de Versiones con Git & GitHub*, exclusivamente para grupos o equipos constituidos y **con solicitud de mucha antelación**.

## Descripción general

CodeMentor reúne en un sitio 100% estático:

- Portada con el estado de cierre del proyecto, aviso de talleres grupales vigentes y reseñas verificadas.
- Página UCAB con el archivo de la etapa de tutorías, los talleres gratuitos vigentes y formulario de contacto.
- Catálogo de recursos, laboratorios y becas con búsqueda y filtros por etiquetas.
- Portafolio de proyectos y repositorios abiertos.
- Metodología de enseñanza (contenido de archivo), autoevaluación de estudio, sección personal y blog técnico.
- Formularios conectados a Formspree y enlaces directos a WhatsApp.

### Recursos de cierre

- **[ucab-inf-postmortem](https://jrgil20.github.io/ucab-inf-postmortem/)** ([repositorio](https://github.com/Jrgil20/ucab-inf-postmortem)): postmortem académico de Ingeniería Informática UCAB con histórico, programas oficiales por materia, planes de estudio, material de estudio e hitos. Está enlazado como recurso de cierre desde `/recursos`, el pie de página y la página UCAB de CodeMentor.
- El repositorio del postmortem registra a CodeMentor como hito de cierre en la sección **Después de la carga** (`/#/cierre`).

## Tecnologías

| Capa | Herramienta |
| --- | --- |
| UI | React 18, TypeScript 5, Tailwind CSS 3 |
| Enrutamiento | React Router DOM 6 (SPA con `BrowserRouter`) |
| Animaciones e iconos | Framer Motion, Lucide React |
| Formularios | React Hook Form + Formspree |
| Metadatos SEO | React Helmet Async |
| Build y desarrollo | Vite 5, pnpm |
| Calidad | ESLint 9 + TypeScript (`tsc --noEmit`) |
| CI/CD | GitHub Actions + Netlify / GitHub Pages |

## Arquitectura

### Diagrama de capas

```mermaid
flowchart TD
    U["Usuario / Navegador"] --> R["React 18 + React Router"]
    R --> P["Páginas (src/pages)"]
    P --> C["Componentes (common / home / tutoring)"]
    C --> D["Datos tipados (src/data)"]
    C --> E["Estilos y animaciones (Tailwind + Framer Motion + Lucide)"]
    C --> F["Formularios Formspree + WhatsApp"]
    D --> T["Tipos (src/types)"]
    P --> B["Build Vite → dist/ (HTML + CSS + JS estáticos)"]
    B --> N["Netlify (netlify.toml + _redirects)"]
    B --> G["GitHub Pages (deploy.yml + 404.html fallback)"]
    GH["Push a main"] --> CI["CI: lint + typecheck + build"]
    GH --> DEP["Deploy: build con base /CodeMentor/"]
    CI --> GH
    DEP --> G
```

### Flujo de datos

1. `src/App.tsx` define las rutas con `BrowserRouter` y toma `import.meta.env.BASE_URL` como `basename`, por lo que la misma app funciona en la raíz (`/`) y en un subdirectorio (`/CodeMentor/`).
2. Las páginas consumen datos tipados desde `src/data/*.ts` (`tutoring.ts`, `testimonials.ts`, `resources.ts`, `projects.ts`, `blog.ts`, `academic.ts`, `questions.ts`). No hay backend ni base de datos: todo el contenido se compila dentro del bundle.
3. El estado de cierre vive en `TUTORING_STATUS` (`src/data/tutoring.ts`); `ACTIVE_FREE_WORKSHOPS` deriva únicamente los talleres gratuitos vigentes y `ARCHIVED_SUBJECTS` conserva la información histórica de las materias.
4. Los componentes reutilizables `TutoringClosureNotice` y `FreeGroupWorkshops` mantienen consistente el mensaje de cierre y las condiciones de los talleres en portada, `/ucab` y `/calendario`.
5. Los formularios envían a Formspree mediante `fetch`; los CTAs de WhatsApp usan `getWhatsappUrl()` con mensajes precargados.

### Estructura de carpetas

```text
CodeMentor/
├── .github/workflows/
│   ├── ci.yml                  # Lint, typecheck y build en push/PR
│   └── deploy.yml              # Build y despliegue a GitHub Pages
├── docs/screenshots/           # Capturas reales usadas en este README
├── public/
│   ├── _redirects              # Fallback SPA para Netlify
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── common/             # Button, Footer, Header, Section
│   │   ├── home/               # Hero, UcabTutoring, Testimonials, CTASection...
│   │   └── tutoring/           # TutoringClosureNotice, FreeGroupWorkshops
│   ├── data/                   # Contenido tipado del sitio
│   ├── pages/                  # Vistas por ruta (Home, Ucab, Resources, ...)
│   ├── types/index.ts          # Interfaces compartidas
│   ├── App.tsx                 # Rutas, layout y metadatos base
│   ├── main.tsx                # Punto de entrada
│   └── index.css               # Directivas Tailwind
├── netlify.toml                # Configuración de build/redirects en Netlify
├── vite.config.ts              # Plugin React y base configurable por entorno
├── tailwind.config.js
├── eslint.config.js
├── package.json                # Scripts y dependencias (pnpm)
├── pnpm-lock.yaml
└── LICENSE                     # MIT
```

### Rutas principales

| Ruta | Vista |
| --- | --- |
| `/` | Portada: estado del proyecto, talleres vigentes, reseñas, proyectos y CTA |
| `/ucab` | Archivo de la etapa UCAB, talleres gratuitos para grupos y contacto |
| `/recursos` | Recursos, laboratorios y becas con búsqueda/filtros |
| `/proyectos` | Portafolio de proyectos y repositorios |
| `/metodologia` | Metodología de enseñanza (archivo) |
| `/sobre-mi` | Perfil académico y técnico |
| `/auto-evaluacion` | Cuestionario de diagnóstico y ruta recomendada |
| `/calendario` | Agenda cerrada y talleres grupales vigentes |
| `/contacto` | Información de contacto y formulario |
| `/blog` | Artículos técnicos |

## Capturas

Capturas reales del sitio compilado (modo claro, diciembre 2026):

| Portada | UCAB — etapa finalizada |
| --- | --- |
| ![Portada de CodeMentor](docs/screenshots/home.png) | ![Página UCAB con aviso de cierre](docs/screenshots/ucab.png) |

| Talleres gratuitos para grupos | Recursos y laboratorios |
| --- | --- |
| ![Talleres gratuitos para grupos](docs/screenshots/talleres-grupales.png) | ![Catálogo de recursos](docs/screenshots/recursos.png) |

| Proyectos y repositorios | Sobre mí |
| --- | --- |
| ![Portafolio de proyectos](docs/screenshots/proyectos.png) | ![Perfil académico y técnico](docs/screenshots/sobre-mi.png) |

## Desarrollo local

El proyecto usa **pnpm** como gestor de paquetes.

```bash
# Instalar dependencias (respeta el lockfile)
pnpm install --frozen-lockfile

# Iniciar servidor de desarrollo
pnpm run dev

# Compilar para producción (sitio estático en dist/)
pnpm run build

# Previsualizar la compilación local
pnpm run preview
```

### Scripts disponibles

| Script | Descripción |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo con HMR |
| `pnpm build` | Compilación de producción en `dist/` |
| `pnpm preview` | Sirve localmente el contenido de `dist/` |
| `pnpm lint` | Análisis estático con ESLint |
| `pnpm typecheck` | Verificación de tipos con TypeScript (`tsc --noEmit`) |

`pnpm-workspace.yaml` habilita el script de instalación de `esbuild` (`allowBuilds`) para que la instalación congelada funcione en CI.

## CI/CD y despliegue

- **CI (`ci.yml`)**: se ejecuta en cada `push` a `main`, en pull requests y manualmente. Instala con `pnpm install --frozen-lockfile` y corre `lint`, `typecheck` y `build`.
- **Deploy a GitHub Pages (`deploy.yml`)**: en cada `push` a `main` o ejecución manual, repite las verificaciones, compila con `VITE_BASE_PATH=/CodeMentor/`, copia `index.html` a `404.html` para el fallback de SPA y publica en GitHub Pages mediante `actions/deploy-pages`.
- **Netlify**: `netlify.toml` define `pnpm build`, carpeta `dist` y redirección SPA; `public/_redirects` actúa como respaldo. El sitio principal sigue disponible en [jrgmentor.netlify.app](https://jrgmentor.netlify.app) y se compila con base `/`.
- **Desarrollo local**: si necesitás probar el build con subdirectorio, ejecutá `VITE_BASE_PATH=/CodeMentor/ pnpm build`.

## Licencia

Distribuido bajo la licencia **MIT**. Consultá [LICENSE](LICENSE) para el texto completo.

Copyright © 2026 Jesús R. Gil Farías ([Jrgil20](https://github.com/Jrgil20)).
