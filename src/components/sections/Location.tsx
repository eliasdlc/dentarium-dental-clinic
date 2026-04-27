'use client';
import { MapPin, Clock, Phone, Mail, ArrowRight, Calendar } from 'lucide-react';
import { CONTACT } from '@/data/content';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { useBooking } from '@/components/shared/BookingProvider';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  isLast?: boolean;
}

function InfoRow({ icon, label, children, isLast }: InfoRowProps) {
  return (
    <div
      className="grid grid-cols-[44px_1fr] gap-4"
      style={{
        paddingBottom: isLast ? 0 : 22,
        borderBottom: isLast ? 'none' : '1px solid var(--d-gold-soft)',
      }}
    >
      <span
        className="grid place-items-center w-11 h-11 rounded-[10px]"
        style={{ background: 'var(--d-blue-bg)', color: 'var(--d-blue-deep)' }}
      >
        {icon}
      </span>
      <div>
        <h4
          className="text-[14px] font-semibold uppercase tracking-[0.04em]"
          style={{ color: 'var(--d-navy-60)', fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
        >
          {label}
        </h4>
        <div
          className="mt-1 text-[17px] font-semibold leading-[1.45]"
          style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function Location() {
  const { openBooking } = useBooking();

  return (
    <section id="ubicacion" className="section bg-white">
      <div className="container-main">
        <SectionHeader
          eyebrow="Encuéntranos"
          title={
            <>
              En el corazón de <em>Santiago</em>.
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-14 items-start">
          {/* Info */}
          <ScrollReveal delay={0}>
            <div className="grid gap-5">
              <InfoRow icon={<MapPin size={20} />} label="Dirección">
                {CONTACT.address.street}
                <br />
                {CONTACT.address.sector}
                <div className="text-[14px] font-normal mt-1" style={{ color: 'var(--d-navy-60)' }}>
                  {CONTACT.address.city}, {CONTACT.address.country}
                </div>
              </InfoRow>

              <InfoRow icon={<Clock size={20} />} label="Horarios de atención">
                {CONTACT.hours.weekdays}
                <div className="text-[17px] font-semibold mt-1.5">{CONTACT.hours.saturday}</div>
                <div className="text-[14px] font-normal mt-1" style={{ color: 'var(--d-navy-60)' }}>
                  {CONTACT.hours.sunday}
                </div>
              </InfoRow>

              <InfoRow icon={<Phone size={20} />} label="Contacto" isLast>
                <a href={CONTACT.phoneHref} className="hover:text-[var(--d-blue)] transition-colors">
                  {CONTACT.phoneDisplay}
                </a>
                <div className="mt-1 text-[14px] font-normal flex items-center gap-1.5" style={{ color: 'var(--d-navy-60)' }}>
                  <Mail size={13} />
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-[var(--d-blue)] transition-colors break-all">
                    {CONTACT.email}
                  </a>
                </div>
              </InfoRow>

              <div className="flex flex-wrap gap-2.5 mt-2">
                <button onClick={() => openBooking()} className="btn btn-primary">
                  <Calendar size={18} />
                  Agendar Cita
                </button>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon size={18} />
                  WhatsApp
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Map card */}
          <ScrollReveal delay={0.15} direction="right">
            <div className="bg-white rounded-[var(--d-radius-lg)] border border-[var(--d-navy-10)] overflow-hidden">
              <iframe
                title="Ubicación de Dentarium"
                src={CONTACT.googleMaps}
                className="block w-full"
                style={{ aspectRatio: '4/3', border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div
                  className="font-semibold text-[15px]"
                  style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                >
                  Dentarium
                  <span className="block text-[12px] font-medium mt-0.5" style={{ color: 'var(--d-navy-60)' }}>
                    {CONTACT.address.street}
                  </span>
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Calle+Camara+Junior+16+Reparto+Oquet+Santiago+Republica+Dominicana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  Cómo llegar <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
