import React from 'react';
import { CalendarClock, CheckCircle2, Clock, MessageCircle, Users } from 'lucide-react';
import { ACTIVE_FREE_WORKSHOPS, getWhatsappUrl } from '../../data/tutoring';

interface FreeGroupWorkshopsProps {
  showCta?: boolean;
  className?: string;
}

export const FreeGroupWorkshops: React.FC<FreeGroupWorkshopsProps> = ({
  showCta = true,
  className = '',
}) => {
  return (
    <div className={className}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {ACTIVE_FREE_WORKSHOPS.map((workshop) => (
          <div
            key={workshop.id}
            className="p-6 rounded-2xl border bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700 ring-2 ring-emerald-500/10 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-700">
                  <span>🎁</span> {workshop.badge || 'Taller Gratis para Grupos'}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {workshop.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                {workshop.description}
              </p>

              <div className="space-y-1.5 mb-4">
                {workshop.topics.map((topic, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300">
                    <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-emerald-200 dark:border-emerald-800/70 space-y-3">
              <div className="flex items-start gap-2 text-xs text-emerald-900/90 dark:text-emerald-200/90">
                <CalendarClock size={15} className="mt-0.5 flex-shrink-0 text-emerald-700 dark:text-emerald-400" />
                <span>{workshop.conditionNotice}</span>
              </div>
              {showCta && (
                <a
                  href={getWhatsappUrl(`Hola! Tengo un grupo y quiero consultar por el taller gratuito de "${workshop.name}" con mucha antelación`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
                >
                  <MessageCircle size={15} />
                  Consultar disponibilidad con antelación
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 max-w-5xl mx-auto rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-emerald-900 dark:text-emerald-200">
          <Users size={16} className="flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>
            Ambos talleres son <strong>exclusivamente para grupos o equipos constituidos</strong> y requieren solicitarse con <strong>mucha antelación</strong>.
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-emerald-800/80 dark:text-emerald-300/80 whitespace-nowrap">
          <Clock size={13} />
          Zona horaria de Caracas (GMT-4)
        </div>
      </div>
    </div>
  );
};

export default FreeGroupWorkshops;
