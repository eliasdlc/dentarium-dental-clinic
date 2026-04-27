import { Phone, Mail, MapPin } from 'lucide-react';
import { CONTACT } from '@/data/content';
import { LogoMark } from '@/components/shared/LogoMark';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { InstagramIcon, FacebookIcon } from '@/components/shared/SocialIcons';

const SERVICES_LINKS = [
  { label: 'Estética dental', href: '#servicios' },
  { label: 'Ortodoncia invisible', href: '#servicios' },
  { label: 'Implantes', href: '#servicios' },
  { label: 'Odontopediatría', href: '#servicios' },
];

const CLINIC_LINKS = [
  { label: 'Por qué Dentarium', href: '#por-que' },
  { label: 'Nuestros doctores', href: '#doctores' },
  { label: 'Equipo completo', href: '#equipo' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Ubicación', href: '#ubicacion' },
];

export function Footer() {
  return (
    <footer
      className="text-white/70"
      style={{ background: 'var(--d-navy)', paddingTop: 64, paddingBottom: 28 }}
    >
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          {/* Col 1 — Brand */}
          <div>
            <a
              href="#top"
              className="flex items-center gap-2.5 font-bold text-[20px] !text-white"
              style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
            >
              <LogoMark size={34} variant="white" />
              <span>Dentarium</span>
            </a>
            <p className="mt-4 text-[14px] leading-relaxed max-w-xs text-white">
              Clínica dental en Santiago, República Dominicana. Precisión médica, trato profundamente humano.
            </p>
       
            <div className="flex gap-2.5 mt-5">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Dentarium"
                className="w-9 h-9 rounded-[10px] bg-white/10 hover:bg-[var(--d-blue)] flex items-center justify-center transition-colors"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Dentarium"
                className="w-9 h-9 rounded-[10px] bg-white/10 hover:bg-[var(--d-blue)] flex items-center justify-center transition-colors"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Dentarium"
                className="w-9 h-9 rounded-[10px] bg-white/10 hover:bg-[var(--d-whatsapp)] flex items-center justify-center transition-colors"
              >
                <WhatsAppIcon size={16} />
              </a>
            </div>
          </div>

          {/* Col 2 — Services */}
          <div>
            <h5
              className="!text-white text-[13px] font-semibold tracking-[0.08em] uppercase mb-4"
              style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
            >
              Servicios
            </h5>
            <ul className="grid gap-2.5 text-[14px]">
              {SERVICES_LINKS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="hover:text-[var(--d-blue-soft)] transition-colors">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Clinic */}
          <div>
            <h5
              className="!text-white text-[13px] font-semibold tracking-[0.08em] uppercase mb-4"
              style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
            >
              Clínica
            </h5>
            <ul className="grid gap-2.5 text-[14px]">
              {CLINIC_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-[var(--d-blue-soft)] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h5
              className="!text-white text-[13px] font-semibold tracking-[0.08em] uppercase mb-4"
              style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
            >
              Contacto
            </h5>
            <ul className="grid gap-3 text-[14px]">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[var(--d-blue-soft)] shrink-0 mt-0.5" />
                <span>
                  {CONTACT.address.street}
                  <br />
                  {CONTACT.address.sector}, Santiago
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="text-[var(--d-blue-soft)] shrink-0 mt-0.5" />
                <a href={CONTACT.phoneHref} className="hover:text-[var(--d-blue-soft)] transition-colors">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="text-[var(--d-blue-soft)] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-[var(--d-blue-soft)] transition-colors break-all"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-6 flex flex-wrap justify-between gap-3 text-[13px] pb-14 sm:pb-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}
        >
          <div>© {new Date().getFullYear()} Dentarium · Clínica Dental. Todos los derechos reservados.</div>
          <div>Hecho con cuidado en Santiago, RD.</div>
        </div>
      </div>
    </footer>
  );
}
