import React from 'react';
import { Helmet } from 'react-helmet-async';
import Section from '../components/common/Section';
import TutoringClosureNotice from '../components/tutoring/TutoringClosureNotice';
import FreeGroupWorkshops from '../components/tutoring/FreeGroupWorkshops';

const CalendarPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Agenda y talleres | CodeMentor UCAB</title>
        <meta name="description" content="La agenda de tutorías personalizadas de CodeMentor está cerrada. Consultá los talleres gratuitos vigentes para grupos, que deben solicitarse con mucha antelación." />
      </Helmet>

      <div className="pt-20">
        <Section
          title="Agenda de CodeMentor"
          subtitle="Las tutorías personalizadas finalizaron. No hay horarios disponibles para reservar; solo quedan talleres gratuitos para grupos con solicitud anticipada."
          centered
          background="light"
        >
          <div className="max-w-5xl mx-auto mb-12">
            <TutoringClosureNotice />
          </div>

          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Talleres Gratuitos Vigentes para Grupos
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Programación Competitiva y Control de Versiones con Git & GitHub. Ambos son solo para grupos o equipos constituidos y requieren agendarse con mucha antelación.
            </p>
          </div>

          <FreeGroupWorkshops />
        </Section>
      </div>
    </>
  );
};

export default CalendarPage;
