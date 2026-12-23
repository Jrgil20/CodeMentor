import { Subject } from '../types';

export const UCAB_SUBJECTS: Subject[] = [
  {
    id: 'ed',
    name: 'Estructura de Datos',
    isMain: true,
    description: 'Enfoque prioritario: Listas enlazadas, árboles binarios, AVL, grafos, tablas hash y complejidad algorítmica (Big O).',
    topics: ['Memoria dinámica', 'Punteros y referencias', 'Árboles y Grafos', 'Optimización y Big O']
  },
  {
    id: 'bd',
    name: 'Bases de Datos',
    isMain: true,
    description: 'Enfoque prioritario: Modelo relacional, álgebra relacional, normalización (1FN a BCNF), SQL avanzado, transacciones (ACID) e indexación.',
    topics: ['Modelo E/R y Relacional', 'Normalización (1FN-BCNF)', 'SQL Avanzado', 'Transacciones y ACID']
  },
  {
    id: 'poo',
    name: 'Programación Orientada a Objetos',
    isMain: false,
    description: 'Abstracción, encapsulamiento, herencia, polimorfismo, diseño de clases y patrones de diseño iniciales.',
    topics: ['Clases y Objetos', 'Herencia y Polimorfismo', 'Interfaces', 'Clean Code']
  },
  {
    id: 'is',
    name: 'Ingeniería de Software',
    isMain: false,
    description: 'Metodologías de desarrollo, ciclo de vida de software, diagramado UML, requerimientos y aseguramiento de calidad.',
    topics: ['Modelado UML', 'Patrones de Arquitectura', 'Testing', 'Gestión de Proyectos']
  },
  {
    id: 'ds',
    name: 'Desarrollo de Software',
    isMain: false,
    description: 'Práctica intensiva con tecnologías modernas, control de versiones (Git), trabajo colaborativo e integración de componentes.',
    topics: ['Git y GitHub', 'Desarrollo Full Stack', 'APIs REST', 'Bases de Datos']
  },
  {
    id: 'git-github',
    name: 'Control de Versiones con Git & GitHub',
    isMain: false,
    isFree: true,
    badge: 'Taller Gratis para Grupos (30 min)',
    description: 'Sesión intensiva y práctica de 30 minutos sobre gestión de repositorios, estrategias de ramas (branching), resolución de conflictos y Pull Requests. Dirigida exclusivamente a grupos o equipos.',
    topics: ['Fundamentos de Git', 'Branching & Merge', 'Pull Requests en GitHub', 'Solo para grupos'],
    conditionNotice: '* Requiere agendarse con mucha antelación. Exclusiva para grupos o equipos constituidos (no individual). Sesión única de 30 minutos por grupo y sujeta a disponibilidad de agenda.'
  },
  {
    id: 'prog-comp',
    name: 'Programación Competitiva (ICPC, RPC & Codeforces)',
    isMain: false,
    isFree: true,
    badge: 'Taller Gratis para Grupos',
    description: 'Entrenamiento táctico en resolución algorítmica bajo presión, dinámicas de trabajo en contest y optimización extrema de tiempo de ejecución (Big O).',
    topics: ['ICPC & RPC Contest', 'Problemas de Codeforces', 'Estrategia de Equipo', 'Algoritmos & Big O'],
    conditionNotice: '* Requiere agendarse con mucha antelación. Exclusiva para equipos o grupos de estudio formalmente constituidos. Sesión única por grupo y sujeta a disponibilidad de agenda.'
  }
];

export const ACTIVE_FREE_WORKSHOPS = UCAB_SUBJECTS.filter((subject) => subject.isFree);

export const ARCHIVED_SUBJECTS = UCAB_SUBJECTS.filter((subject) => !subject.isFree);

export const TUTORING_STATUS = {
  isOpen: false,
  badge: 'Tutorías finalizadas',
  shortNotice: 'Etapa de tutorías cerrada · Sitio en modo archivo',
  title: 'CodeMentor cerró su etapa de tutorías',
  description: 'Ya no imparto tutorías personalizadas porque completé mi carga académica. El sitio queda como archivo de recursos, proyectos y reseñas verificadas.',
  closedAt: 'Diciembre 2026',
  remainingOfferingsNotice: 'Los talleres gratuitos de Programación Competitiva y Control de Versiones con Git & GitHub continúan vigentes únicamente para grupos y deben agendarse con mucha antelación.',
  workshopsCta: 'Consultar taller grupal por WhatsApp',
};

export const CONTACT_CONFIG = {
  formspreeEndpoint: 'https://formspree.io/f/xeojygpr',
  whatsappNumber: '584248981415',
  email: 'jrgil.20@est.ucab.edu.ve',
  githubUser: 'Jrgil20',
  githubUrl: 'https://github.com/Jrgil20',
  defaultWhatsappMessage: 'Hola! Escribo desde CodeMentor para hacer una consulta.'
};

export const getWhatsappUrl = (message?: string): string => {
  const text = message ? encodeURIComponent(message) : encodeURIComponent(CONTACT_CONFIG.defaultWhatsappMessage);
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${text}`;
};
