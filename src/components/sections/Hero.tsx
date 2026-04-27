'use client';
import { motion } from 'framer-motion';
import { Calendar, Star, Shield } from 'lucide-react';
import { CONTACT, HERO_STATS } from '@/data/content';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Placeholder } from '@/components/shared/Placeholder';
import { useBooking } from '@/components/shared/BookingProvider';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';

export function Hero() {
  const { openBooking } = useBooking();

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{ paddingTop: 56, paddingBottom: 96 }}
    >
      {/* Ambient gradients — blue/gold only, no mint */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 85% 0%, rgba(0,144,214,0.10) 0%, transparent 55%), radial-gradient(ellipse at 0% 60%, rgba(212,175,55,0.10) 0%, transparent 50%)',
        }}
      />
      <div
        aria-hidden
        className="absolute -top-24 right-[-15%] w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,144,214,0.12), transparent 70%)' }}
      />

      <div className="container-main relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
          {/* LEFT */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span
                className="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1 bg-white border border-[var(--d-navy-10)] rounded-full text-[13px]"
                style={{
                  color: 'var(--d-navy)',
                  boxShadow: 'var(--d-shadow-sm)',
                }}
              >
                <span
                  className="grid place-items-center w-[22px] h-[22px] rounded-full text-[var(--d-navy)]"
                  style={{ background: 'rgba(212,175,55,0.25)' }}
                >
                  <Star size={12} fill="currentColor" />
                </span>
                <strong className="font-semibold">4.9</strong>
                <span className="text-[var(--d-navy-60)]">· 320+ pacientes en Google</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 font-bold leading-[1.05]"
              style={{
                fontSize: 'clamp(36px, 5.5vw, 64px)',
                letterSpacing: '-0.025em',
                fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
              }}
            >
              Tu sonrisa en las{' '}
              <em
                className="not-italic"
                style={{
                  fontFamily: 'var(--d-font-display), Fraunces, serif',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: 'var(--d-blue)',
                  letterSpacing: '-0.015em',
                }}
              >
                mejores manos
              </em>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-[520px] leading-[1.55]"
              style={{ fontSize: 18, color: 'var(--d-navy-60)' }}
            >
              Atención experta y profundamente humana en el corazón de Santiago. Más de 12 años cuidando sonrisas dominicanas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button onClick={() => openBooking()} className="btn btn-primary">
                <Calendar size={18} />
                Agendar Cita
              </button>
              <a
                className="btn btn-ghost"
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={18} />
                WhatsApp
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-10 grid grid-cols-3 gap-6 max-w-[520px] pt-7"
              style={{ borderTop: '1px solid var(--d-gold-soft)' }}
            >
              {HERO_STATS.map((s) => (
                <div key={s.label}>
                  <div
                    className="font-bold text-[28px] leading-tight"
                    style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif', color: 'var(--d-navy)' }}
                  >
                    {s.num}
                  </div>
                  <div className="text-[12px] mt-0.5 leading-snug" style={{ color: 'var(--d-navy-60)' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — visual */}
          <div className="relative w-full max-w-[480px] mx-auto lg:ml-auto" style={{ aspectRatio: '4 / 5' }}>
            <Placeholder
              label="Atención profesional · Santiago, RD"
              tone="portrait"
              className="w-full h-full rounded-[var(--d-radius-lg)]"
            />

            {/* Rating card — bottom-left */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute bg-white rounded-[var(--d-radius)] p-4 flex items-center gap-3"
              style={{
                bottom: -22,
                left: -16,
                width: 240,
                boxShadow: 'var(--d-shadow-lg)',
              }}
            >
              <span
                className="grid place-items-center shrink-0"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: 'rgba(212,175,55,0.14)',
                  color: 'var(--d-gold)',
                }}
              >
                <Star size={18} fill="currentColor" />
              </span>
              <div className="min-w-0">
                <div
                  className="font-semibold text-[14px]"
                  style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                >
                  Excelente atención
                </div>
                <div className="text-[12px] mt-0.5 truncate" style={{ color: 'var(--d-navy-60)' }}>
                  “Me quitaron el miedo” — María R.
                </div>
              </div>
            </motion.div>

            {/* Shield card — top-right */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute bg-white rounded-[var(--d-radius)] p-4 flex items-center gap-3"
              style={{
                top: 24,
                right: -16,
                width: 210,
                boxShadow: 'var(--d-shadow-lg)',
              }}
            >
              <span
                className="grid place-items-center shrink-0"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: 'var(--d-blue-bg)',
                  color: 'var(--d-blue-deep)',
                }}
              >
                <Shield size={18} />
              </span>
              <div className="min-w-0">
                <div
                  className="font-semibold text-[14px]"
                  style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                >
                  Esterilización
                </div>
                <div className="text-[12px] mt-0.5" style={{ color: 'var(--d-navy-60)' }}>
                  Protocolo hospitalario
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile-only: rebalance floating cards (smaller offsets) */}
      <style>{`
        @media (max-width: 600px) {
          section#top .absolute[style*="left: -16px"] { left: 8px !important; bottom: -16px !important; }
          section#top .absolute[style*="right: -16px"] { right: 8px !important; top: 16px !important; }
        }
      `}</style>
    </section>
  );
}
