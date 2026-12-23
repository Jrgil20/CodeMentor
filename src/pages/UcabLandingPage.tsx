import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Archive,
  CalendarClock,
  CheckCircle2,
  MessageCircle,
  MessageSquare,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  ARCHIVED_SUBJECTS,
  CONTACT_CONFIG,
  TUTORING_STATUS,
  getWhatsappUrl,
} from '../data/tutoring';
import { PENDING_REVIEWS, testimonials } from '../data/testimonials';
import Button from '../components/common/Button';
import TutoringClosureNotice from '../components/tutoring/TutoringClosureNotice';
import FreeGroupWorkshops from '../components/tutoring/FreeGroupWorkshops';

const UcabLandingPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch(CONTACT_CONFIG.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert('Hubo un problema. Por favor escribime por WhatsApp.');
      }
    } catch {
      alert('Error de conexión. Podés escribir directamente por WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>UCAB | CodeMentor — Etapa de tutorías finalizada</title>
        <meta
          name="description"
          content="CodeMentor cerró sus tutorías personalizadas al completar la carga académica. El sitio queda como archivo y mantiene solo dos talleres gratuitos para grupos: Programación Competitiva y Git & GitHub, con solicitud anticipada."
        />
      </Helmet>

      {/* Hero UCAB */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-amber-50/70 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <a
              href="#talleres-grupales"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200 border border-amber-300 dark:border-amber-800 mb-6 shadow-sm hover:bg-amber-200/70 dark:hover:bg-amber-950 transition-colors"
            >
              <Archive size={15} className="text-amber-700 dark:text-amber-300" />
              <span>{TUTORING_STATUS.badge} · {TUTORING_STATUS.closedAt} · Ver talleres vigentes</span>
            </a>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 tracking-tight leading-tight">
              CodeMentor UCAB: <span className="text-blue-600 dark:text-blue-400">etapa de tutorías finalizada</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Ya no imparto tutorías personalizadas porque completé mi carga académica. Esta página queda como archivo de la etapa UCAB. Solo siguen vigentes dos talleres gratuitos para grupos, que deben agendarse con mucha antelación.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <a
                href="#talleres-grupales"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg"
              >
                <Users size={18} />
                Ver talleres gratuitos para grupos
              </a>
              <Button to="/recursos" variant="outline" size="lg" className="w-full sm:w-auto">
                Explorar recursos de estudio
              </Button>
            </div>

            {/* Micro métricas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-gray-200 dark:border-gray-800 text-left max-w-3xl mx-auto">
              <div>
                <p className="text-xs text-gray-500">Tutorías personalizadas</p>
                <p className="text-sm font-bold text-amber-700 dark:text-amber-400">Finalizadas</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Oferta vigente</p>
                <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">2 talleres gratis para grupos</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Último grupo acompañado</p>
                <p className="text-sm font-bold text-blue-600 dark:text-blue-400">+2 alumnos en Bases de Datos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cierre y archivo */}
      <section className="py-16 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <TutoringClosureNotice />

          <div className="mt-8 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50/70 dark:bg-gray-800/60 p-6">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2">
              Materias acompañadas durante la etapa activa (archivo)
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-4">
              Estas materias formaron parte de las tutorías personalizadas, que ya no están disponibles. El material y los recursos de estudio siguen accesibles en el sitio.
            </p>
            <div className="flex flex-wrap gap-2">
              {ARCHIVED_SUBJECTS.map((subject) => (
                <span
                  key={subject.id}
                  className="text-xs font-medium px-3 py-1 rounded-lg bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                >
                  {subject.name}
                </span>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-700">
              <a
                href="https://jrgil20.github.io/ucab-inf-postmortem/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <Archive size={15} />
                Recurso de cierre: Postmortem Académico UCAB (histórico, programas y material de estudio) →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Talleres gratuitos vigentes */}
      <section id="talleres-grupales" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800/60 border-y border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 mb-3">
              <CalendarClock size={14} />
              Única oferta vigente
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Talleres Gratuitos para Grupos
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              La tutoría personalizada cerró, pero estos dos talleres gratuitos siguen disponibles exclusivamente para grupos o equipos constituidos. Es obligatorio solicitarlos con mucha antelación.
            </p>
          </div>

          <FreeGroupWorkshops />
        </div>
      </section>

      {/* Reseñas Reales */}
      <section className="py-16 md:py-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 mb-3">
              <ShieldCheck size={14} />
              Opiniones Reales
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Lo que Dicen Estudiantes de la UCAB
            </h2>
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Reseñas 100% transparentes y sin filtrar. Solo se comprueba que hayan cursado efectivamente para garantizar autenticidad.
            </p>
          </div>

          {testimonials.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
              {testimonials.map((test) => (
                <div
                  key={test.id}
                  className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                        <CheckCircle2 size={12} />
                        Alumno Verificado
                      </span>
                      <span className="text-[11px] text-gray-400">{test.period}</span>
                    </div>
                    <p className="text-xs md:text-sm text-gray-700 dark:text-gray-300 italic mb-4 leading-relaxed whitespace-pre-line">
                      "{test.content}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-3">
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 dark:text-white">
                        {test.isAnonymous ? 'Estudiante UCAB (Anónimo)' : test.name}
                      </h4>
                      <p className="text-[11px] text-blue-600 dark:text-blue-400">
                        {test.subject} {test.role ? `• ${test.role}` : ''}
                      </p>
                    </div>
                    {test.rating ? (
                      <div className="text-amber-400 text-xs">
                        {'★'.repeat(test.rating)}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Resultados pendientes de reseña */}
          {PENDING_REVIEWS.map((note) => (
            <div
              key={note.id}
              className="max-w-2xl mx-auto mb-8 text-center bg-blue-50/60 dark:bg-blue-950/30 rounded-2xl border border-blue-200 dark:border-blue-900/60 p-6"
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 mb-2">
                <ShieldCheck size={12} />
                Reseñas en camino · {note.subject}
              </span>
              <h4 className="text-sm md:text-base font-bold text-gray-900 dark:text-white mb-1">
                {note.headline}
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                {note.detail}
              </p>
            </div>
          ))}

          <div className="max-w-2xl mx-auto text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
            <h4 className="text-xs md:text-sm font-semibold text-gray-900 dark:text-white mb-1">
              ¿Viste clases o talleres conmigo?
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 max-w-md mx-auto">
              Tu experiencia real ayuda a otros estudiantes. Podés enviar tu testimonio por WhatsApp para verificarlo y publicarlo.
            </p>
            <a
              href={getWhatsappUrl("Hola Jesús, cursé contigo en la UCAB y me gustaría dejar una reseña para tu web.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              <MessageSquare size={14} />
              Enviar testimonio por WhatsApp →
            </a>
          </div>
        </div>
      </section>

      {/* Formulario / Contacto */}
      <section className="py-16 md:py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 mb-3">
                <MessageCircle size={14} />
                Contacto
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Consultas sobre talleres grupales y recursos
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Las tutorías personalizadas están cerradas. Escribime si representás a un grupo y querés solicitar un taller gratuito con mucha antelación, o si tienes una consulta general.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 rounded-xl text-center text-xs text-emerald-800 dark:text-emerald-200">
                ✓ ¡Mensaje recibido! Te responderé a la brevedad.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="_subject" value="Consulta desde página UCAB (etapa cerrada)" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Nombre</label>
                    <input type="text" name="name" required placeholder="Tu nombre" className="w-full text-xs px-3.5 py-2.5 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Correo electrónico</label>
                    <input type="email" name="email" required placeholder="tu@email.com" className="w-full text-xs px-3.5 py-2.5 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Motivo de contacto</label>
                    <select name="subject" className="w-full text-xs px-3.5 py-2.5 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white">
                      <option value="Taller de Programación Competitiva para grupos">Taller de Programación Competitiva (grupos, con antelación)</option>
                      <option value="Taller de Git & GitHub para grupos">Taller de Git & GitHub (grupos, con antelación)</option>
                      <option value="Consulta general">Consulta general</option>
                      <option value="Reseña de ex-alumno">Reseña de ex-alumno</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">WhatsApp (opcional)</label>
                    <input type="tel" name="whatsapp" placeholder="+58 4XX..." className="w-full text-xs px-3.5 py-2.5 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Contame el motivo de tu consulta. Si es un taller grupal, indicá cuántas personas son y la fecha tentativa con antelación..."
                    className="w-full text-xs px-3.5 py-2.5 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors disabled:opacity-50"
                  >
                    <Send size={14} />
                    {loading ? 'Enviando...' : 'Enviar mensaje'}
                  </button>

                  <a
                    href={getWhatsappUrl('Hola! Escribo desde la página UCAB de CodeMentor para hacer una consulta')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <MessageCircle size={15} />
                    O escribime por WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default UcabLandingPage;
