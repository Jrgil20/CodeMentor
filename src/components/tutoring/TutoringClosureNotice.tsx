import React from 'react';
import { Archive, CalendarClock, MessageCircle, Users } from 'lucide-react';
import { TUTORING_STATUS, getWhatsappUrl } from '../../data/tutoring';

interface TutoringClosureNoticeProps {
  compact?: boolean;
  showCta?: boolean;
  className?: string;
}

export const TutoringClosureNotice: React.FC<TutoringClosureNoticeProps> = ({
  compact = false,
  showCta = true,
  className = '',
}) => {
  return (
    <div
      className={`rounded-2xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 p-5 sm:p-6 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="max-w-3xl">
          <div className="inline-flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-200/80 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200">
              <Archive size={13} />
              {TUTORING_STATUS.badge}
            </span>
            <span className="text-xs text-amber-800/80 dark:text-amber-300/80">
              {TUTORING_STATUS.closedAt}
            </span>
          </div>

          <h3 className={`font-bold text-gray-900 dark:text-white ${compact ? 'text-lg' : 'text-xl sm:text-2xl'} mb-2`}>
            {TUTORING_STATUS.title}
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
            {TUTORING_STATUS.description}
          </p>

          <ul className="space-y-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
            <li className="flex items-start gap-2">
              <Users size={15} className="text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
              <span>{TUTORING_STATUS.remainingOfferingsNotice}</span>
            </li>
            <li className="flex items-start gap-2">
              <CalendarClock size={15} className="text-amber-700 dark:text-amber-400 mt-0.5 flex-shrink-0" />
              <span>No hay horarios de tutorías personalizadas disponibles para reservar.</span>
            </li>
          </ul>
        </div>

        {showCta && (
          <a
            href={getWhatsappUrl('Hola! Represento a un grupo y quiero consultar por un taller gratuito con mucha antelación')}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-center inline-flex items-center gap-2 whitespace-nowrap bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all shadow-sm hover:shadow flex-shrink-0"
          >
            <MessageCircle size={15} />
            Consultar taller grupal
          </a>
        )}
      </div>
    </div>
  );
};

export default TutoringClosureNotice;
