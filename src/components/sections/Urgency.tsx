import { CONTACT } from '@/data/content';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';

export function Urgency() {
  return (
    <div
      className="relative overflow-hidden text-white"
      style={{ background: 'var(--d-navy)', padding: '22px 0' }}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 90% 50%, rgba(0,144,214,0.22) 0, transparent 50%)',
        }}
      />
      <div className="container-main relative flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="pulse-dot" />
          <div>
            <h3
              className="!text-white text-[18px] font-semibold m-0"
              style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
            >
              ¿Dolor agudo? Te atendemos hoy.
            </h3>
            <p className="text-white/70 text-[14px] mt-0.5">
              Contacto directo por WhatsApp · respondemos en menos de 10 minutos.
            </p>
          </div>
        </div>
        <a
          className="btn btn-whatsapp"
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={18} />
          Escribir ahora
        </a>
      </div>
    </div>
  );
}
