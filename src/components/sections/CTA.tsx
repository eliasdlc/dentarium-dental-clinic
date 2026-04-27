'use client';
import { Calendar } from 'lucide-react';
import { CONTACT } from '@/data/content';
import { useBooking } from '@/components/shared/BookingProvider';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';

export function CTA() {
  const { openBooking } = useBooking();

  return (
    <section className="pb-16 md:pb-24">
      <div className="container-main">
        <div
          className="relative overflow-hidden rounded-[var(--d-radius-lg)] grid grid-cols-1 md:grid-cols-[1.5fr_auto] gap-6 items-center text-white"
          style={{
            background: 'var(--d-navy)',
            padding: '44px 28px',
          }}
        >
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 100% 0%, rgba(0,144,214,0.32) 0, transparent 55%), radial-gradient(circle at 0% 100%, rgba(212,175,55,0.10) 0, transparent 55%)',
            }}
          />
          <div className="relative">
            <h2
              className="!text-white"
              style={{
                fontSize: 'clamp(24px, 3vw, 34px)',
                fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
                fontWeight: 700,
                lineHeight: 1.15,
              }}
            >
              ¿Listo para una sonrisa que te haga sonreír?
            </h2>
            <p className="mt-2.5 max-w-[520px] text-white/70">
              Agenda tu primera consulta hoy. Te respondemos en minutos y reservamos el horario que mejor te quede.
            </p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            <button onClick={() => openBooking()} className="btn btn-primary">
              <Calendar size={18} />
              Agendar Cita
            </button>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost on-dark"
            >
              <WhatsAppIcon size={18} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 800px) {
          section.pb-16 .relative.rounded-\\[var\\(--d-radius-lg\\)\\] {
            padding: 56px !important;
          }
        }
      `}</style>
    </section>
  );
}
