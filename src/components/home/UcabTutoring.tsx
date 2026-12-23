import React from 'react';
import { Archive, BookOpen } from 'lucide-react';
import Button from '../common/Button';
import TutoringClosureNotice from '../tutoring/TutoringClosureNotice';
import FreeGroupWorkshops from '../tutoring/FreeGroupWorkshops';
import { ARCHIVED_SUBJECTS, TUTORING_STATUS } from '../../data/tutoring';

const UcabTutoring: React.FC = () => {
  return (
    <section id="tutorias-ucab" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800/60 border-y border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        {/* Aviso de cierre */}
        <div className="max-w-5xl mx-auto mb-14">
          <TutoringClosureNotice />
        </div>

        {/* Encabezado */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 mb-3">
            <BookOpen size={14} />
            Etapa UCAB finalizada
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Talleres Gratuitos para Grupos
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Después del cierre de tutorías personalizadas, solo continúan vigentes estos dos talleres gratuitos para grupos o equipos. Ambos requieren agendarse con mucha antelación.
          </p>
        </div>

        <FreeGroupWorkshops className="mb-14" />

        {/* Archivo de materias */}
        <div className="max-w-5xl mx-auto rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/60 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-2">
            <Archive size={16} className="text-gray-500 dark:text-gray-400" />
            Materias acompañadas durante la etapa activa (archivo)
          </div>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            {TUTORING_STATUS.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {ARCHIVED_SUBJECTS.map((subject) => (
              <span
                key={subject.id}
                className="text-xs font-medium px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
              >
                {subject.name}
              </span>
            ))}
          </div>
          <div className="mt-5">
            <Button to="/ucab" variant="outline" size="sm">
              Ver página UCAB (archivo y talleres)
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UcabTutoring;
