import { Resource } from '../types';

export const resources: Resource[] = [
  {
    id: 13,
    title: "Postmortem Académico UCAB (ucab-inf-postmortem)",
    description: "Recurso de cierre de la carrera: histórico académico no oficial de Ingeniería Informática UCAB, programas oficiales por materia, planes de estudio, material de estudio, hitos y enlaces a proyectos y repositorios.",
    category: "Archivo UCAB",
    tag: ["proyecto", "plataforma"],
    type: "project",
    link: "https://jrgil20.github.io/ucab-inf-postmortem/",
    githubLink: "https://github.com/Jrgil20/ucab-inf-postmortem",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80",
    pinned: true
  },
  {
    id: 1,
    title: "Sistema de Bases de Datos UCAB (Proyecto Récord 20/20)",
    description: "Diseño e implementación integral de un sistema de bases de datos relacional robusto en la UCAB. Calificación final obtenida: 20 / 20. Incluye modelado E/R, normalización BCNF, consultas SQL complejas y lógica transaccional ACID.",
    category: "Bases de Datos",
    tag: "proyecto",
    type: "project",
    link: "https://github.com/Jrgil20/SBD_G9",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=600&q=80",
    pinned: true
  },
  {
    id: 2,
    title: "Perspectiva Horaria UCAB",
    description: "Herramienta web interactiva para la planificación y consolidación de horarios universitarios en Ingeniería Informática (UCAB). Organiza secciones con drag & drop, detecta conflictos automáticamente, calcula horas semanales y permite copiar los NRCs al portapapeles.",
    category: "Herramientas",
    tag: "herramienta",
    type: "tool",
    link: "https://jrgil20.github.io/PerspectivaHoraria/",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Calculadora y Gestor de Notas Universitarias (GAPTO10)",
    description: "Herramienta para el seguimiento, gestión y cálculo ponderado de notas académicas universitarias.",
    category: "Herramientas",
    tag: "herramienta",
    type: "tool",
    link: "https://jrgil20.github.io/gapto10-cfpp/",
    githubLink: "https://github.com/Jrgil20/gapto10-cfpp",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
    pinned: true
  },
  {
    id: 4,
    title: "Visualizador Interactivo de Estructuras de Datos y Algoritmos (USFCA)",
    description: "Animaciones y simulaciones interactivas paso a paso para comprender estructuras de datos complejas (árboles BST, AVL, grafos, algoritmos de ordenamiento) en tiempo real.",
    category: "Estructuras de Datos",
    tag: "herramienta",
    type: "tool",
    link: "https://www.cs.usfca.edu/~galles/visualization/Algorithms.html",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    title: "Guías y Ejercicios de Estructuras de Datos",
    description: "Guías técnicas, ejercicios prácticos y material de apoyo sobre estructuras de datos fundamentales y análisis de complejidad algorítmica (Big O).",
    category: "Estructuras de Datos",
    tag: "lab",
    type: "lab",
    link: "https://github.com/Jrgil20/Asesorias_Estructuta-de-Datos",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80",
    pinned: true
  },
  {
    id: 6,
    title: "Demo de Autenticación SSO en la Nube (TechCorp SSO)",
    description: "Proyecto de arquitectura en la nube para la demostración de integración Single Sign-On (SSO), gestión de identidades y seguridad en infraestructura cloud empresarial.",
    category: "Computación en la Nube",
    tag: "proyecto",
    type: "project",
    link: "https://github.com/Jrgil20/techcorp-sso-demo",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    title: "Keylogger Educativo para Linux (X11)",
    description: "Proyecto de investigación en ciberseguridad enfocado en la captura y análisis didáctico de eventos de entrada a bajo nivel en entornos de escritorio Linux X11 para la detección de vulnerabilidades.",
    category: "Ciberseguridad",
    tag: "proyecto",
    type: "project",
    link: "https://github.com/Jrgil20/KeyloggerEducativoParaLinuxX11",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    title: "Laboratorios de Inteligencia Artificial y Machine Learning",
    description: "Laboratorios prácticos de inteligencia artificial y aprendizaje automático (modelos predictivos, clasificación, regresión y procesamiento de datos).",
    category: "Inteligencia Artificial",
    tag: "lab",
    type: "lab",
    link: "https://github.com/Jrgil20/IA-AprendizajeAutomatico_Labs",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    title: "Laboratorios Prácticos de Ciberseguridad",
    description: "Prácticas y laboratorios de ciberseguridad, análisis de vulnerabilidades, exploits didácticos y seguridad informática.",
    category: "Ciberseguridad",
    tag: "lab",
    type: "lab",
    link: "https://github.com/Jrgil20/PracticasCiberSeguridad",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    title: "Worker de Transcripción Automatizada de Clases",
    description: "Servicio worker en segundo plano para la ingesta, transcripción automatizada y procesamiento de audio/clases.",
    category: "Desarrollo Backend",
    tag: ["herramienta", "proyecto"],
    type: "project",
    link: "https://github.com/Jrgil20/class-transcription-worker",
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    title: "Algoritmos y Métodos Numéricos",
    description: "Implementación de algoritmos y métodos de análisis numérico (solución de ecuaciones no lineales, sistemas de ecuaciones, interpolación e integración).",
    category: "Algoritmos",
    tag: "lab",
    type: "lab",
    link: "https://github.com/Jrgil20/Numerical_methods",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    title: "Beca de Programación Competitiva — Academia CPC (AVECI)",
    description: "En la página principal de aveci.org tienen una beca para hacer el curso de Programación Competitiva en la Academia CPC. Oportunidad de formación intensiva en algoritmos avanzados, resolución de problemas y estructuras de datos para competencias.",
    category: "Becas y Comunidad",
    tag: ["beca", "oportunidad", "plataforma"],
    type: "scholarship",
    link: "https://aveci.org",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
    pinned: true,
    expiresBadge: "Válido hasta Agosto 2027"
  }
];