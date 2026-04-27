'use client';
import { useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { CONTACT } from '@/data/content';
import { useBooking } from './BookingProvider';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingActions() {
  const { openBooking } = useBooking();

  useEffect(() => {
    document.body.classList.add('has-sticky-cta');
    return () => document.body.classList.remove('has-sticky-cta');
  }, []);

  return (
    <>
      {/* Floating WhatsApp FAB */}
      <a
        className="fab-wa"
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <WhatsAppIcon size={26} />
      </a>

      {/* Mobile sticky bottom CTA */}
      <div className="mobile-sticky-cta" role="region" aria-label="Acciones rápidas">
        <button
          className="btn btn-primary"
          onClick={() => openBooking()}
          style={{ flex: 1 }}
          aria-label="Agendar cita"
        >
          <Calendar size={18} />
          Agendar Cita
        </button>
        <a
          className="btn btn-whatsapp"
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          style={{ flex: 'none', padding: '14px 18px' }}
          aria-label="Abrir WhatsApp"
        >
          <WhatsAppIcon size={20} />
        </a>
      </div>
    </>
  );
}
